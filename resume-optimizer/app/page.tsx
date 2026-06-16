"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, FileText, Target } from "lucide-react";

export default function HomePage() {
  return (
    <div className='flex min-h-screen flex-col'>
      {/* Header */}
      <header className='sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
        <div className='container flex h-14 items-center'>
          <div className='flex items-center gap-2 font-bold text-xl'>
            <Sparkles className='h-5 w-5 text-primary' />
            <span>AI 简历优化</span>
          </div>
          <nav className='ml-auto flex items-center gap-4'>
            <Link
              href='/dashboard'
              className='text-sm font-medium text-muted-foreground hover:text-primary transition-colors'
            >
              工作台
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className='flex-1'>
        <section className='container flex flex-col items-center justify-center gap-8 py-24 md:py-32 text-center'>
          <div className='inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium text-muted-foreground'>
            <Sparkles className='mr-2 h-3.5 w-3.5' />
            基于 Vercel AI SDK 的智能优化引擎
          </div>

          <h1 className='text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl'>
            让 AI 帮你打造
            <span className='text-primary block mt-2'>完美简历</span>
          </h1>

          <p className='max-w-[42rem] text-muted-foreground text-lg sm:text-xl leading-relaxed'>
            输入你的简历和目标职位描述，AI 将为你提供精准的优化建议，
            让你的简历在招聘系统中脱颖而出。
          </p>

          <div className='flex flex-col sm:flex-row gap-4 mt-4'>
            <Link href='/dashboard'>
              <Button size='lg' className='gap-2 text-base px-8'>
                开始诊断
                <ArrowRight className='h-4 w-4' />
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 max-w-4xl w-full'>
            <div className='flex flex-col items-center gap-3 p-6 rounded-xl border bg-card'>
              <div className='p-3 rounded-full bg-primary/10'>
                <FileText className='h-6 w-6 text-primary' />
              </div>
              <h3 className='font-semibold'>智能分析</h3>
              <p className='text-sm text-muted-foreground text-center'>
                深度解析简历内容，识别关键信息与潜在问题
              </p>
            </div>
            <div className='flex flex-col items-center gap-3 p-6 rounded-xl border bg-card'>
              <div className='p-3 rounded-full bg-primary/10'>
                <Target className='h-6 w-6 text-primary' />
              </div>
              <h3 className='font-semibold'>精准匹配</h3>
              <p className='text-sm text-muted-foreground text-center'>
                根据职位描述 JD，提供针对性的优化建议
              </p>
            </div>
            <div className='flex flex-col items-center gap-3 p-6 rounded-xl border bg-card'>
              <div className='p-3 rounded-full bg-primary/10'>
                <Sparkles className='h-6 w-6 text-primary' />
              </div>
              <h3 className='font-semibold'>实时流式输出</h3>
              <p className='text-sm text-muted-foreground text-center'>
                基于 Vercel AI SDK 的极速流式响应体验
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className='border-t py-6 text-center text-sm text-muted-foreground'>
        <p>© 2024 AI 简历优化. All rights reserved.</p>
      </footer>
    </div>
  );
}
