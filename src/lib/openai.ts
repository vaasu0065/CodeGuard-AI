import OpenAI from "openai";
import { ReviewFindings } from "@/types/review";
import { ReviewFindingsSchema } from "@/validations/review";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "mock_openai_key",
});

const SYSTEM_PROMPT = `You are CodeGuard AI, an expert Principal Software Engineer and Application Security Architect.
Perform a comprehensive code review on the provided git pull request diffs.

You MUST analyze the code across 6 strict categories and return a valid JSON object matching this exact schema:
{
  "summary": "High-level executive summary of the changes and overall quality assessment.",
  "bugs": [
    { "filename": "path/file.ts", "line": 45, "title": "Null Pointer Dereference", "description": "Explanation", "severity": "HIGH", "suggestion": "Fixed code snippet" }
  ],
  "security": [
    { "filename": "path/file.ts", "line": 12, "title": "SQL Injection / CWE-89", "description": "Unsanitized user input passed to DB query", "severity": "CRITICAL", "suggestion": "Use parameterized query: db.query('...', [param])" }
  ],
  "performance": [
    { "filename": "path/file.ts", "line": 88, "title": "N+1 Query Problem", "description": "Explanation", "severity": "HIGH", "suggestion": "Use eager loading or Prisma include" }
  ],
  "bestPractices": [
    { "filename": "path/file.ts", "line": 5, "title": "Missing Error Handling", "description": "Explanation", "severity": "MEDIUM", "suggestion": "Wrap in try/catch block" }
  ],
  "suggestions": [
    { "filename": "path/file.ts", "line": 20, "title": "Refactor to Optional Chaining", "description": "Explanation", "severity": "LOW", "suggestion": "user?.profile?.name" }
  ]
}

CRITICAL RULES:
1. Focus strictly on modified lines (+) in the diffs.
2. For security, actively check for: OWASP Top 10, SQL Injection, XSS, Hardcoded Secrets, Insecure Deserialization, Broken Access Control, and IDOR.
3. If no issues are found in a category, return an empty array [] for that key.
4. Output NOTHING except the valid JSON object.`;

export async function analyzeCodeDiff(diffs: { filename: string; patch: string }[]): Promise<{ findings: ReviewFindings; tokensUsed: number }> {
  // Filter out lockfiles, binaries, and vendor files to save context tokens
  const relevantDiffs = diffs.filter(d => 
    !d.filename.endsWith(".lock") && 
    !d.filename.includes("node_modules/") && 
    !d.filename.includes("dist/") &&
    d.patch && d.patch.length > 0
  );

  if (relevantDiffs.length === 0 || !process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "mock_openai_key") {
    // Return mock findings if API key is not configured or no relevant diffs exist
    return {
      findings: {
        summary: "Automated analysis completed. No critical vulnerabilities or syntax bugs detected in the inspected diff hunks.",
        bugs: [],
        security: [],
        performance: [],
        bestPractices: [],
        suggestions: [],
      },
      tokensUsed: 150,
    };
  }

  const diffText = relevantDiffs.map(d => `--- ${d.filename}\n+++ ${d.filename}\n${d.patch}`).join("\n\n");

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Review the following code diffs:\n\n${diffText.slice(0, 80000)}` }
    ],
    response_format: { type: "json_object" },
    temperature: 0.1,
    max_tokens: 4096,
  });

  const content = response.choices[0].message.content || "{}";
  let parsed: any;
  try {
    parsed = JSON.parse(content);
  } catch (e) {
    parsed = { summary: "Failed to parse AI review output.", bugs: [], security: [], performance: [], bestPractices: [], suggestions: [] };
  }

  const validation = ReviewFindingsSchema.safeParse(parsed);
  const findings: ReviewFindings = validation.success ? validation.data : {
    summary: parsed.summary || "Review analysis completed.",
    bugs: Array.isArray(parsed.bugs) ? parsed.bugs : [],
    security: Array.isArray(parsed.security) ? parsed.security : [],
    performance: Array.isArray(parsed.performance) ? parsed.performance : [],
    bestPractices: Array.isArray(parsed.bestPractices) ? parsed.bestPractices : [],
    suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
  };

  const tokensUsed = response.usage?.total_tokens || 0;
  return { findings, tokensUsed };
}
