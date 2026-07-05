import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "mock_openai_key" });

export async function generateTests(codeSnippet: string, framework = "Jest + TypeScript"): Promise<string> {
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "mock_openai_key") {
    return `// Auto-generated ${framework} test suite placeholder\ndescribe("Module Tests", () => {\n  it("should pass standard execution", () => {\n    expect(true).toBe(true);\n  });\n});`;
  }

  const prompt = `Generate a comprehensive test suite using ${framework} for the following code.
Include:
1. Unit tests for happy paths.
2. Edge case tests (null, undefined, boundary values).
3. Error handling and exception assertion tests.
4. Mocking of external dependencies or database calls where applicable.
Return ONLY the executable test file code enclosed in fenced code blocks without introductory chatter.`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: "You are an expert QA Automation Engineer. Write robust, production-ready unit and integration tests." },
      { role: "user", content: `${prompt}\n\nCode:\n\`\`\`typescript\n${codeSnippet}\n\`\`\`` }
    ],
    temperature: 0.2,
  });

  return response.choices[0].message.content || "";
}
