import { z } from "zod";

export const ConnectRepositorySchema = z.object({
  owner: z.string().min(1, "Repository owner is required").max(100),
  name: z.string().min(1, "Repository name is required").max(100),
  githubRepoId: z.union([z.string(), z.number()]).transform(val => val.toString()),
  private: z.boolean().default(false),
});

export const CheckoutSessionSchema = z.object({
  priceId: z.string().min(1, "Price ID is required"),
  planType: z.enum(["FREE", "PRO", "TEAM"]),
});

export const ReviewQuerySchema = z.object({
  page: z.string().optional().default("1").transform(val => parseInt(val, 10)),
  limit: z.string().optional().default("10").transform(val => parseInt(val, 10)),
  repositoryId: z.string().optional(),
  status: z.enum(["PENDING", "PROCESSING", "COMPLETED", "FAILED"]).optional(),
});
