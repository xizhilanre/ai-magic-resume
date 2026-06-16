import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";

// Allow streaming responses up to 60 seconds
export const maxDuration = 60;

const deepseek = createOpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY ?? "",
});

const SYSTEM_PROMPT = `# Role
你是一位拥有 10 年经验的资深技术招聘专家 (Tech Recruiter)，精通 ATS (Application Tracking System) 筛选规则。

# Task
请分析候选人简历与 JD 的匹配度，并给出优化后的简历内容。

# Requirements

1. **STAR 法则**：将经历改写为 Situation, Task, Action, Result 格式。
2. **关键词植入**：从 JD 中提取高频关键词，自然融入简历。
3. **量化成果**：将"提升了性能"改为"性能提升 50%"。
4. **语气**：专业、自信、客观。

# Output Format

请返回 Markdown 格式，结构如下：

## 匹配度评分

给出 0-100 的评分，并说明理由。

## 缺失关键词

列出 JD 中有但简历中未体现的关键词。

## 深度分析

详细分析简历与 JD 的匹配情况。

## 优化后简历

给出完整的优化后简历内容。
`;

export async function POST(req: Request) {
  const { resume, jd } = (await req.json()) as {
    resume?: string;
    jd?: string;
  };

  if (!resume?.trim() || !jd?.trim()) {
    return new Response(
      JSON.stringify({ error: "简历和职位描述不能为空" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const prompt = `候选人简历内容：\n${resume}\n\n目标职位 JD：\n${jd}`;

  const result = streamText({
    model: deepseek.chat("deepseek-v4-flash"),
    system: SYSTEM_PROMPT,
    prompt,
  });

  return result.toTextStreamResponse();
}
