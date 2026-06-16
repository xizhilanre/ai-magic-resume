# 2026-06-16 实现 /api/optimize 接口

## 需求概述

实现基于 DeepSeek Flash 模型的简历优化 API，使用 Vercel AI SDK 进行流式生成。

## 技术方案

### 1. 模型接入

- **Provider**: DeepSeek AI (OpenAI-compatible API)
- **Base URL**: `https://api.deepseek.com/v1`
- **Model**: `deepseek-flash`
- **SDK**: `@ai-sdk/openai` 的 `createOpenAI` 方法

由于 DeepSeek API 完全兼容 OpenAI 接口规范，因此可以直接使用 `@ai-sdk/openai` 创建 provider 实例，只需替换 `baseURL` 即可，无需学习新的 API 写法。

### 2. 后端实现 (`app/api/optimize/route.ts`)

核心逻辑：

1. 使用 `createOpenAI` 创建指向 DeepSeek 的 provider 实例。
2. 接收 POST 请求，解析 `resume` 和 `jd` 字段。
3. 使用 `streamText` 发起流式生成请求。
4. 通过 `toTextStreamResponse()` 将流式结果返回给前端。

System Prompt 设计要点：

- 角色设定：10 年经验资深技术招聘专家，精通 ATS 筛选规则。
- 明确要求：STAR 法则、关键词植入、量化成果、专业语气。
- 输出格式：Markdown，包含评分、缺失关键词、深度分析、优化后简历四个部分。

### 3. 前端实现 (`app/dashboard/page.tsx`)

- 使用 `@ai-sdk/react` 的 `useCompletion` 钩子连接 API。
- 通过 `complete("", { body: { resume, jd } })` 发送请求。
- `completion` 字段自动接收流式返回的文本。
- `isLoading` 用于展示加载状态。
- 保留原有的 `StreamingResult` 组件进行 Markdown 渲染。

### 4. 新增依赖

- `@ai-sdk/openai`: OpenAI provider for Vercel AI SDK
- `@ai-sdk/react`: React hooks for Vercel AI SDK

### 5. 环境变量

- `DEEPSEEK_API_KEY`: 从 DeepSeek 平台获取的 API Key。
- 已创建 `.env.local.example` 作为配置模板。

## 踩坑记录

1. **`ai` v6 的导入路径变更**
   - `ai/react` 已废弃，React hooks 需要从 `@ai-sdk/react` 导入。
   - 错误：`Cannot find module 'ai/react'`
   - 修正：`import { useCompletion } from "@ai-sdk/react"`

2. **`streamText` 的响应方法变更**
   - `toDataStreamResponse()` 在 `ai` v6 中不存在。
   - 错误：`Property 'toDataStreamResponse' does not exist`
   - 修正：使用 `toTextStreamResponse()`

3. **`@ai-sdk/openai` v3 默认调用 Responses API**
   - `@ai-sdk/openai` v3 默认使用 OpenAI 的 `/responses` 端点（Responses API），而非 `/chat/completions`。
   - DeepSeek 虽然兼容 OpenAI 接口规范，但只支持 Chat Completions API。
   - 错误：`AI_APICallError: Not Found`，请求 URL 为 `https://api.deepseek.com/v1/responses`
   - 修正：将 `deepseek("deepseek-flash")` 改为 `deepseek.chat("deepseek-flash")`，显式指定使用 Chat Completions 接口。

## 文件变更

- `app/api/optimize/route.ts` (新增)
- `app/dashboard/page.tsx` (重写：替换模拟数据为真实 API 调用)
- `.env.local.example` (新增)
- `package.json` / `package-lock.json` (新增依赖)

## 后续可优化点

- 增加输入内容的字符数限制和校验。
- 增加 API 调用失败时的重试机制。
- 支持保存历史优化记录到数据库。
