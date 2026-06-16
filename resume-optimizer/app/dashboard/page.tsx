"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { StreamingResult } from "@/components/streaming-result";
import {
  Sparkles,
  ArrowLeft,
  FileText,
  Briefcase,
  Wand2,
  Loader2,
} from "lucide-react";

export default function DashboardPage() {
  const [resume, setResume] = useState("");
  const [jd, setJd] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const handleOptimize = useCallback(() => {
    if (!resume.trim() || !jd.trim()) return;

    setIsLoading(true);
    setHasStarted(true);
    setResult("");

    // 模拟流式输出（后续替换为真实 AI SDK 调用）
    const mockResponse = `## 简历优化报告

### 1. 关键词匹配分析

根据职位描述，以下是建议补充的关键词：
- **React / Next.js**：你的简历中提到了前端开发，但未明确提及 React 生态
- **TypeScript**：JD 中明确要求，建议在技能栏中前置
- **性能优化**：可补充具体的优化案例和数据指标

### 2. 结构优化建议

| 原内容 | 优化建议 |
|--------|----------|
| "负责前端开发" | "主导前端架构设计，支持日活 10w+ 用户" |
| "使用 Vue 开发" | "基于 Vue 3 + TypeScript 重构核心模块，首屏加载提升 40%" |

### 3. 项目经历量化

建议将项目成果用数据表达：
- 将 "提升了网站速度" 改为 "通过代码分割和懒加载，LCP 从 2.8s 降至 1.2s"
- 增加具体的团队规模、项目周期信息

---

*💡 提示：以上分析基于你提供的职位描述，实际面试时建议准备对应案例的详细阐述。*`;

    let index = 0;
    const interval = setInterval(() => {
      index += 3;
      if (index >= mockResponse.length) {
        setResult(mockResponse);
        clearInterval(interval);
        setIsLoading(false);
      } else {
        setResult(mockResponse.slice(0, index));
      }
    }, 15);
  }, [resume, jd]);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            返回首页
          </Link>
          <div className="mx-auto flex items-center gap-2 font-bold text-lg absolute left-1/2 -translate-x-1/2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span>AI 简历优化工作台</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container py-8">
        {/* Input Area */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 items-start">
          {/* Resume Input */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <FileText className="h-4 w-4 text-primary" />
              <label htmlFor="resume">你的简历</label>
            </div>
            <Textarea
              id="resume"
              placeholder="在此粘贴你的简历内容..."
              className="min-h-[280px] resize-y font-mono text-sm leading-relaxed"
              value={resume}
              onChange={(e) => setResume(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              支持纯文本或 Markdown 格式
            </p>
          </div>

          {/* Optimize Button - Center */}
          <div className="flex items-center justify-center lg:pt-8">
            <Button
              size="lg"
              className="gap-2 w-full lg:w-auto lg:px-6 shadow-lg"
              onClick={handleOptimize}
              disabled={isLoading || !resume.trim() || !jd.trim()}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  优化中...
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4" />
                  开始优化
                </>
              )}
            </Button>
          </div>

          {/* JD Input */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Briefcase className="h-4 w-4 text-primary" />
              <label htmlFor="jd">职位描述 (JD)</label>
            </div>
            <Textarea
              id="jd"
              placeholder="在此粘贴目标职位的 JD..."
              className="min-h-[280px] resize-y font-mono text-sm leading-relaxed"
              value={jd}
              onChange={(e) => setJd(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              越详细的 JD 能得到越精准的分析结果
            </p>
          </div>
        </div>

        {/* Result Area */}
        {hasStarted && (
          <div className="mt-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">优化结果</h2>
            </div>
            <StreamingResult content={result} isLoading={isLoading} />
          </div>
        )}
      </main>
    </div>
  );
}
