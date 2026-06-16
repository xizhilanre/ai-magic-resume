"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { Loader2 } from "lucide-react";

interface StreamingResultProps {
  content: string;
  isLoading?: boolean;
}

export function StreamingResult({ content, isLoading }: StreamingResultProps) {
  return (
    <div className="relative rounded-xl border bg-card text-card-foreground shadow-sm">
      <div className="p-6 prose prose-slate dark:prose-invert max-w-none">
        {content ? (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
            components={{
              h2: ({ children }) => (
                <h2 className="text-xl font-semibold mt-8 mb-4 text-foreground border-b pb-2">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-lg font-semibold mt-6 mb-3 text-foreground">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="leading-7 mb-4 text-foreground/90">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc pl-6 mb-4 space-y-1">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal pl-6 mb-4 space-y-1">{children}</ol>
              ),
              li: ({ children }) => (
                <li className="text-foreground/90">{children}</li>
              ),
              code: ({ children, className }) => {
                const isInline = !className;
                return isInline ? (
                  <code className="rounded bg-muted px-[0.3rem] py-[0.2rem] text-sm font-mono text-foreground">
                    {children}
                  </code>
                ) : (
                  <pre className="rounded-lg bg-muted p-4 overflow-x-auto">
                    <code className={`${className} text-sm font-mono`}>
                      {children}
                    </code>
                  </pre>
                );
              },
              table: ({ children }) => (
                <div className="overflow-x-auto my-4">
                  <table className="w-full border-collapse text-sm">{children}</table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-muted">{children}</thead>
              ),
              th: ({ children }) => (
                <th className="border px-4 py-2 text-left font-semibold">{children}</th>
              ),
              td: ({ children }) => (
                <td className="border px-4 py-2">{children}</td>
              ),
              hr: () => <hr className="my-6 border-border" />,
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground my-4">
                  {children}
                </blockquote>
              ),
              strong: ({ children }) => (
                <strong className="font-semibold text-foreground">{children}</strong>
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        ) : (
          <div className="flex items-center justify-center py-12 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin mr-2" />
            正在生成优化建议...
          </div>
        )}

        {/* Streaming cursor */}
        {isLoading && content && (
          <span className="inline-block w-2 h-5 bg-primary ml-1 animate-pulse align-middle" />
        )}
      </div>
    </div>
  );
}
