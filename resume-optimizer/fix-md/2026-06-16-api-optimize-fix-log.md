# Fix Log — /api/optimize 接口联调

## 修复 1：Responses API 与 Chat Completions API 不匹配

### 现象
点击"开始优化"后接口返回 404：
```
AI_APICallError: Not Found
url: 'https://api.deepseek.com/v1/responses'
```

### 根因
`@ai-sdk/openai` v3 默认调用 OpenAI 的 `/responses` 端点（Responses API），而 DeepSeek 虽然兼容 OpenAI 接口规范，但**只支持 Chat Completions API**（`/chat/completions`）。

### 修正
```typescript
// app/api/optimize/route.ts
// 之前：默认使用 Responses API
model: deepseek("deepseek-flash"),

// 之后：显式使用 Chat Completions API
model: deepseek.chat("deepseek-flash"),
```

---

## 修复 2：模型名称拼写错误

### 现象
接口返回 400：
```
The supported API model names are deepseek-v4-pro or deepseek-v4-flash,
but you passed deepseek-flash.
```

### 根因
DeepSeek 官方模型名为 `deepseek-v4-flash`，代码中写成了 `deepseek-flash`（缺少 `v4-` 前缀）。

### 修正
```typescript
// app/api/optimize/route.ts
// 之前
model: deepseek.chat("deepseek-flash"),

// 之后
model: deepseek.chat("deepseek-v4-flash"),
```

---

## 修复 3：前端流式结果未渲染到页面

### 现象
后端接口正常返回流式文本，但页面始终空白，没有展示优化结果。

### 根因
`useCompletion`（来自 `@ai-sdk/react`）对 `toTextStreamResponse()` 返回的纯文本流解析逻辑不兼容，导致 `completion` 始终为空字符串。

### 修正
放弃 `useCompletion`，改为原生 `fetch` + `ReadableStream` 手动读取流：

```typescript
// app/dashboard/page.tsx
const response = await fetch("/api/optimize", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ resume, jd }),
});

const reader = response.body?.getReader();
const decoder = new TextDecoder();
let done = false;

while (!done) {
  const { value, done: streamDone } = await reader.read();
  done = streamDone;
  if (value) {
    const chunk = decoder.decode(value, { stream: !done });
    setResult((prev) => prev + chunk);
  }
}
```

同时移除了 `@ai-sdk/react` 的依赖引用。

---

## 时间线

| 时间 | 事件 |
|------|------|
| 2026-06-16 | 初始实现 `/api/optimize` 接口，使用 `useCompletion` |
| 2026-06-16 | 修复 1：添加 `.chat()` 显式指定 Chat Completions API |
| 2026-06-16 | 修复 2：修正模型名 `deepseek-flash` → `deepseek-v4-flash` |
| 2026-06-16 | 修复 3：前端改用原生 `fetch` + `ReadableStream` 实现流式展示 |
