'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check, Eye, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Message } from '@/store/chat-store';

interface ChatMessageProps {
  message: Message;
  onPreview?: (htmlCode: string) => void;
}

export function ChatMessage({ message, onPreview }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`w-full ${isUser ? 'bg-muted/50' : ''}`}>
      <div className="max-w-3xl mx-auto px-4 py-5 sm:px-6">
        <div className="flex gap-4">
          {/* Avatar */}
          <div className="flex-shrink-0 mt-0.5">
            {isUser ? (
              <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground text-xs font-semibold">Y</span>
              </div>
            ) : (
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <span className="text-white text-xs font-bold">W</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-muted-foreground mb-1.5">
              {isUser ? 'You' : 'WebReco'}
            </div>
            <div className="prose prose-sm sm:prose-base max-w-none text-foreground leading-relaxed">
              <ReactMarkdown
                components={{
                  code(props) {
                    const { children, className, ...rest } = props;
                    const match = /language-(\w+)/.exec(className || '');
                    const isInline = !match && !className;
                    const language = match?.[1] || 'text';
                    const codeContent = String(children).replace(/\n$/, '');

                    if (isInline) {
                      return (
                        <code
                          className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono"
                          {...rest}
                        >
                          {children}
                        </code>
                      );
                    }

                    const isHtml = language === 'html';
                    const isPreviewable = isHtml && !!onPreview;

                    return (
                      <CodeBlock
                        language={language}
                        onPreview={isPreviewable ? onPreview : undefined}
                      >
                        {codeContent}
                      </CodeBlock>
                    );
                  },
                  p({ children }) {
                    return <p className="mb-3 last:mb-0">{children}</p>;
                  },
                  h1({ children }) {
                    return <h1 className="text-xl font-bold mt-6 mb-3">{children}</h1>;
                  },
                  h2({ children }) {
                    return <h2 className="text-lg font-bold mt-5 mb-2">{children}</h2>;
                  },
                  h3({ children }) {
                    return <h3 className="text-base font-bold mt-4 mb-2">{children}</h3>;
                  },
                  ul({ children }) {
                    return <ul className="list-disc pl-6 mb-3 space-y-1">{children}</ul>;
                  },
                  ol({ children }) {
                    return <ol className="list-decimal pl-6 mb-3 space-y-1">{children}</ol>;
                  },
                  li({ children }) {
                    return <li className="leading-relaxed">{children}</li>;
                  },
                  blockquote({ children }) {
                    return (
                      <blockquote className="border-l-3 border-muted-foreground/30 pl-4 italic text-muted-foreground my-3">
                        {children}
                      </blockquote>
                    );
                  },
                  a({ children, href }) {
                    return (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700 underline">
                        {children}
                      </a>
                    );
                  },
                  table({ children }) {
                    return (
                      <div className="overflow-x-auto my-3">
                        <table className="min-w-full border border-border rounded">{children}</table>
                      </div>
                    );
                  },
                  th({ children }) {
                    return <th className="border border-border bg-muted px-3 py-2 text-left font-semibold">{children}</th>;
                  },
                  td({ children }) {
                    return <td className="border border-border px-3 py-2">{children}</td>;
                  },
                  hr() {
                    return <hr className="my-4 border-border" />;
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CodeBlock({
  language,
  children,
  onPreview,
}: {
  language: string;
  children: string;
  onPreview?: (html: string) => void;
}) {
  const [copied, setCopied] = React.useState(false);
  const [showPreview, setShowPreview] = React.useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePreview = () => {
    if (onPreview) {
      onPreview(children);
    }
    setShowPreview(true);
  };

  const isHtml = language === 'html' && !!onPreview;

  return (
    <div className="relative my-3 rounded-lg overflow-hidden border border-border bg-[#282c34]">
      <div className="flex items-center justify-between px-4 py-2 bg-[#21252b] border-b border-[#181a1f]">
        <div className="flex items-center gap-2">
          {isHtml && (
            <div className="flex items-center gap-0.5 bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider">
              <Code className="h-3 w-3" />
              Previewable
            </div>
          )}
          <span className="text-xs text-[#abb2bf] font-mono">{language}</span>
        </div>
        <div className="flex items-center gap-1">
          {isHtml && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 px-2.5 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/15 gap-1.5"
              onClick={handlePreview}
            >
              <Eye className="h-3.5 w-3.5" />
              <span className="text-xs font-medium">Preview</span>
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-[#abb2bf] hover:text-white hover:bg-[#3e4451]"
            onClick={handleCopy}
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span className="ml-1 text-xs">{copied ? 'Copied' : 'Copy'}</span>
          </Button>
        </div>
      </div>
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{
          margin: 0,
          padding: '1rem',
          background: '#282c34',
          fontSize: '0.8125rem',
          lineHeight: '1.5',
        }}
        showLineNumbers={children.split('\n').length > 3}
        lineNumberStyle={{ color: '#4b5263', minWidth: '2.5em' }}
      >
        {children}
      </SyntaxHighlighter>
    </div>
  );
}