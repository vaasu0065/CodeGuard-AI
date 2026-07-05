import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyGitHubWebhook } from "@/lib/github";
import { reviewQueue } from "@/lib/queue";
import { webhookRateLimiter } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-hub-signature-256");
    const event = req.headers.get("x-github-event");

    if (!event || !["pull_request", "push"].includes(event)) {
      return NextResponse.json({ message: "Event ignored" }, { status: 200 });
    }

    const payload = JSON.parse(rawBody);
    const githubRepoId = payload.repository?.id;

    if (!githubRepoId) {
      return NextResponse.json({ error: "Repository ID missing in payload" }, { status: 400 });
    }

    // Lookup repository and webhook secret in PostgreSQL
    const repository = await db.repository.findUnique({
      where: { githubRepoId: BigInt(githubRepoId) },
      include: { user: true },
    });

    if (!repository || !repository.isActive || !repository.webhookSecret) {
      return NextResponse.json({ error: "Repository not connected or inactive" }, { status: 404 });
    }

    // Cryptographically verify HMAC SHA-256 signature
    const isValid = verifyGitHubWebhook(rawBody, signature, repository.webhookSecret);
    if (!isValid) {
      console.error(`Invalid webhook signature for repo: ${repository.fullName}`);
      return NextResponse.json({ error: "Invalid cryptographic signature" }, { status: 401 });
    }

    // Enforce rate limiting per repository
    if (webhookRateLimiter) {
      const { success } = await webhookRateLimiter.limit(`webhook:${repository.id}`);
      if (!success) {
        return NextResponse.json({ error: "Webhook rate limit exceeded" }, { status: 429 });
      }
    }

    // Handle Pull Request events (opened, synchronize, reopened)
    if (event === "pull_request") {
      const action = payload.action;
      if (!["opened", "synchronize", "reopened"].includes(action)) {
        return NextResponse.json({ message: `PR action '${action}' ignored` }, { status: 200 });
      }

      const user = repository.user;

      // Check Subscription Limits (Free plan limit: 20 reviews/month)
      if (user.subscriptionPlan === "FREE" && user.monthlyReviews >= 20) {
        console.warn(`User ${user.email} exceeded monthly free plan review limit.`);
        return NextResponse.json({ error: "Monthly review quota exceeded for Free plan" }, { status: 403 });
      }

      const prNumber = payload.pull_request.number;
      const prTitle = payload.pull_request.title;
      const commitSha = payload.pull_request.head.sha;

      // Create Review record in database
      const review = await db.review.create({
        data: {
          repositoryId: repository.id,
          userId: user.id,
          pullRequestNumber: prNumber,
          pullRequestTitle: prTitle,
          commitSha: commitSha,
          status: "PENDING",
        },
      });

      // Dispatch asynchronous job to Redis BullMQ queue
      try {
        await reviewQueue.add("process-code-review", {
          reviewId: review.id,
          repositoryId: repository.id,
          userId: user.id,
          owner: repository.owner,
          repo: repository.name,
          pullNumber: prNumber,
          commitSha: commitSha,
          accessToken: user.githubAccessToken || "mock_token",
        });
      } catch (e: any) {
        console.error(`Failed to dispatch review job to BullMQ queue:`, e);
        await db.review.update({
          where: { id: review.id },
          data: { status: "FAILED", errorMessage: "Queue dispatch failure: Redis unreachable" },
        });
        return NextResponse.json({ error: "Queue dispatch failed" }, { status: 503 });
      }

      return NextResponse.json({ message: "Review job dispatched successfully", reviewId: review.id }, { status: 202 });
    }

    return NextResponse.json({ message: "Webhook processed" }, { status: 200 });
  } catch (error: any) {
    console.error("Webhook processing error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
