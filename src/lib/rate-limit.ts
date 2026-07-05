import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// Fallback memory limiter for local development if Upstash Redis is unconfigured
const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? Redis.fromEnv()
  : null;

export const apiRateLimiter = redis
  ? new Ratelimit({
      redis: redis,
      limiter: Ratelimit.slidingWindow(60, "1 m"), // 60 requests per minute
      analytics: true,
    })
  : null;

export const webhookRateLimiter = redis
  ? new Ratelimit({
      redis: redis,
      limiter: Ratelimit.slidingWindow(120, "1 m"), // 120 webhooks per minute
      analytics: true,
    })
  : null;

export async function checkRateLimit(identifier: string, limiter = apiRateLimiter) {
  if (!limiter) {
    // Return mock success if Upstash Redis is not configured in local environment
    return { success: true, limit: 60, remaining: 60, reset: Date.now() + 60000 };
  }
  return await limiter.limit(identifier);
}
