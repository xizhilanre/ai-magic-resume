# AI Magic Resume ✨

基于 **DeepSeek AI** 与 **Vercel AI SDK** 的智能简历优化工具。输入你的简历和目标职位 JD，AI 将实时为你提供精准的优化建议，让你的简历在招聘系统（ATS）中脱颖而出。

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![Vercel AI SDK](https://img.shields.io/badge/Vercel%20AI%20SDK-v6-black?logo=vercel)](https://sdk.vercel.ai/)
[![DeepSeek](https://img.shields.io/badge/DeepSeek-v4--flash-blue)](https://deepseek.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v3-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🚀 核心特性

- **🤖 AI 智能诊断** — 基于 DeepSeek v4-flash 大模型，深度分析简历与职位匹配度
- **⚡ 实时流式输出** — 使用 Vercel AI SDK 的 `streamText`，极速响应、逐字呈现
- **🎯 精准匹配** — 自动提取 JD 高频关键词，智能植入简历
- **📊 STAR 法则优化** — 将经历改写为 Situation / Task / Action / Result 格式
- **📈 量化成果** — 自动将模糊描述转化为数据驱动的成果展示

---

## 🖼️ 预览

| 首页 | 工作台 |
|------|--------|
| 智能引导入口 | 双栏输入 + 实时流式结果 |

---

## 🛠️ 技术栈

| 领域 | 技术 |
|------|------|
| 框架 | [Next.js 14](https://nextjs.org/) (App Router) |
| 语言 | [TypeScript](https://www.typescriptlang.org/) |
| 样式 | [Tailwind CSS](https://tailwindcss.com/) + [Shadcn UI](https://ui.shadcn.com/) |
| AI SDK | [Vercel AI SDK](https://sdk.vercel.ai/) (`ai` + `@ai-sdk/openai`) |
| 模型 | [DeepSeek v4-flash](https://platform.deepseek.com/) (OpenAI-compatible API) |
| 图标 | [Lucide React](https://lucide.dev/) |

---

## 📦 快速开始

### 1. 克隆仓库

```bash
git clone https://github.com/xizhilanre/ai-magic-resume.git
cd ai-magic-resume/resume-optimizer
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

```bash
cp .env.local.example .env.local
```

编辑 `.env.local`，填入你的 [DeepSeek API Key](https://platform.deepseek.com/)：

```bash
DEEPSEEK_API_KEY=sk-your-api-key-here
```

### 4. 启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 即可使用。

---

## 🔧 项目结构

```
resume-optimizer/
├── app/
│   ├── api/optimize/route.ts   # DeepSeek 流式 API 路由
│   ├── dashboard/page.tsx      # 简历优化工作台
│   ├── page.tsx                # 首页
│   └── layout.tsx              # 根布局
├── components/
│   ├── streaming-result.tsx    # Markdown 流式渲染组件
│   └── ui/                     # Shadcn UI 组件
├── dev-md/                     # 开发日志
├── fix-md/                     # 修复日志
└── package.json
```

---

## 🌐 部署

本项目可一键部署到 [Vercel](https://vercel.com/)：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/xizhilanre/ai-magic-resume)

> 部署前请记得在 Vercel 控制台设置环境变量 `DEEPSEEK_API_KEY`。

---

## 📄 开源协议

[MIT](LICENSE) © 2024 AI Magic Resume

---

> 💡 **提示**：本项目由 AI 辅助开发，如果你有任何建议或想参与贡献，欢迎提交 Issue 或 PR！
