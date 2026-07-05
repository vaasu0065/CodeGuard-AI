import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "mock_openai_key" });

export async function generateDocumentation(codeSnippet: string, type: "jsdoc" | "api" | "readme"): Promise<string> {
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "mock_openai_key") {
    return `/**\n * Auto-generated ${type.toUpperCase()} documentation placeholder.\n * Configure OPENAI_API_KEY in .env to generate live documentation.\n */`;
  }

  const prompts = {
    jsdoc: "Generate comprehensive JSDoc/TSDoc comments for all functions, parameters, return types, and exceptions in this code.",
    api: "Generate clear OpenAPI/REST API markdown documentation including endpoints, request body schemas, headers, and response examples for this code.",
    readme: "Generate a professional README.md section explaining the architecture, usage instructions, and configuration options for this module.",
  };

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: "You are an expert technical writer and software architect. Return ONLY the markdown or code documentation requested without introductory chat chatter." },
      { role: "user", content: `${prompts[type]}\n\nCode:\n\`\`\`typescript\n${codeSnippet}\n\`\`\`` }
    ],
    temperature: 0.2,
  });

  return response.choices[0].message.content || "";
}
