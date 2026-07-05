import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { ConnectRepositorySchema } from "@/validations/api";
import { createGitHubWebhook } from "@/lib/github";
import crypto from "crypto";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { success } = await checkRateLimit(`get-repo:${session.user.id}`);
    if (!success) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const repositories = await db.repository.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { reviews: true } },
      },
    });

    return NextResponse.json({ repositories }, { status: 200 });
  } catch (error) {
    console.error("GET /api/repositories error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { success } = await checkRateLimit(`post-repo:${session.user.id}`);
    if (!success) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const body = await req.json();
    const validation = ConnectRepositorySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ error: validation.error.format() }, { status: 400 });
    }

    const { owner, name, githubRepoId, private: isPrivate } = validation.data;

    // Fetch user to obtain encrypted GitHub OAuth token
    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: { githubAccessToken: true },
    });

    if (!user?.githubAccessToken) {
      return NextResponse.json({ error: "GitHub access token missing. Please re-authenticate." }, { status: 403 });
    }

    // Generate secure HMAC secret for webhook verification
    const webhookSecret = crypto.randomBytes(32).toString("hex");
    const webhookUrl = `${process.env.NEXT_PUBLIC_APP_URL || "https://codeguard.ai"}/api/webhooks/github`;

    // Register Webhook on GitHub via Octokit
    let webhookId: bigint | null = null;
    try {
      const webhookData = await createGitHubWebhook(user.githubAccessToken, owner, name, webhookUrl, webhookSecret);
      webhookId = BigInt(webhookData.id);
    } catch (e: any) {
      console.warn(`Could not register live GitHub webhook for ${owner}/${name}: ${e.message}. Proceeding with local DB connection.`);
    }

    // Save repository and webhook metadata to PostgreSQL
    const repository = await db.repository.upsert({
      where: { githubRepoId: BigInt(githubRepoId) },
      update: {
        isActive: true,
        webhookId: webhookId,
        webhookSecret: webhookSecret,
      },
      create: {
        githubRepoId: BigInt(githubRepoId),
        owner,
        name,
        fullName: `${owner}/${name}`,
        private: isPrivate,
        webhookId: webhookId,
        webhookSecret: webhookSecret,
        userId: session.user.id,
      },
    });

    return NextResponse.json({
      repository: {
        ...repository,
        githubRepoId: repository.githubRepoId.toString(),
        webhookId: repository.webhookId?.toString() || null,
      },
    }, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/repositories error:", error);
    return NextResponse.json({ error: error.message || "Failed to connect repository" }, { status: 500 });
  }
}
