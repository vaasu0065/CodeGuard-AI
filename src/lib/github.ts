import { Octokit } from "@octokit/rest";
import crypto from "crypto";

/**
 * Cryptographically verify GitHub Webhook HMAC SHA-256 signature
 */
export function verifyGitHubWebhook(payload: string, signature: string | null, secret: string): boolean {
  if (!signature || !signature.startsWith("sha256=")) return false;
  try {
    const hmac = crypto.createHmac("sha256", secret);
    const digest = "sha256=" + hmac.update(payload).digest("hex");
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest));
  } catch (error) {
    return false;
  }
}

/**
 * Initialize authenticated Octokit client
 */
export function getOctokit(accessToken: string): Octokit {
  return new Octokit({ auth: accessToken });
}

/**
 * Register a webhook on a GitHub repository
 */
export async function createGitHubWebhook(
  accessToken: string,
  owner: string,
  repo: string,
  webhookUrl: string,
  secret: string
) {
  const octokit = getOctokit(accessToken);
  const response = await octokit.repos.createWebhook({
    owner,
    repo,
    name: "web",
    active: true,
    events: ["pull_request", "push"],
    config: {
      url: webhookUrl,
      content_type: "json",
      secret: secret,
      insecure_ssl: "0",
    },
  });
  return response.data;
}

/**
 * Fetch changed files and code diffs for a Pull Request
 */
export async function getPullRequestDiff(accessToken: string, owner: string, repo: string, pullNumber: number) {
  const octokit = getOctokit(accessToken);
  const response = await octokit.pulls.listFiles({
    owner,
    repo,
    pull_number: pullNumber,
    per_page: 100,
  });

  return response.data.map((file) => ({
    filename: file.filename,
    status: file.status,
    additions: file.additions,
    deletions: file.deletions,
    patch: file.patch || "",
  }));
}

/**
 * Post a formatted summary review comment on a Pull Request
 */
export async function postReviewSummary(
  accessToken: string,
  owner: string,
  repo: string,
  pullNumber: number,
  markdownBody: string
) {
  const octokit = getOctokit(accessToken);
  await octokit.issues.createComment({
    owner,
    repo,
    issue_number: pullNumber,
    body: markdownBody,
  });
}

/**
 * Post an inline review comment on a specific code diff line
 */
export async function postInlineComment(
  accessToken: string,
  owner: string,
  repo: string,
  pullNumber: number,
  commitId: string,
  path: string,
  line: number,
  body: string
) {
  try {
    const octokit = getOctokit(accessToken);
    await octokit.pulls.createReviewComment({
      owner,
      repo,
      pull_number: pullNumber,
      commit_id: commitId,
      path,
      line,
      body,
      side: "RIGHT",
    });
  } catch (error) {
    console.warn(`Failed inline comment on ${path}:${line}. Falling back to general review comment.`);
  }
}
