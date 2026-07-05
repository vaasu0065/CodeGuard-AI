import { z } from "zod";

export const ReviewFindingItemSchema = z.object({
  filename: z.string(),
  line: z.number().int().nonnegative(),
  title: z.string(),
  description: z.string(),
  severity: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"]),
  suggestion: z.string().optional(),
});

export const ReviewFindingsSchema = z.object({
  summary: z.string(),
  bugs: z.array(ReviewFindingItemSchema).default([]),
  security: z.array(ReviewFindingItemSchema).default([]),
  performance: z.array(ReviewFindingItemSchema).default([]),
  bestPractices: z.array(ReviewFindingItemSchema).default([]),
  suggestions: z.array(ReviewFindingItemSchema).default([]),
});
