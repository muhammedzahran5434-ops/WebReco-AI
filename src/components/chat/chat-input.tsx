'use client';

import React, { useRef, useEffect } from 'react';
import { Send, Square, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [input, setInput] = React.useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isLoading && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isLoading]);

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canSend = input.trim().length > 0 && !isLoading;

  return (
    <div className="w-full border-t border-border bg-background">
      <div className="max-w-3xl mx-auto px-4 py-3 sm:px-6">
        <div className="relative flex items-end gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm focus-within:border-emerald-500/50 focus-within:ring-1 focus-within:ring-emerald-500/20 transition-all">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask WebReco anything..."
            disabled={isLoading}
            className="flex-1 resize-none border-0 bg-transparent px-2 py-1.5 text-sm sm:text-base min-h-[24px] max-h-[200px] focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/60"
            rows={1}
            style={{
              height: 'auto',
              overflow: 'hidden',
            }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = 'auto';
              target.style.height = Math.min(target.scrollHeight, 200) + 'px';
            }}
          />
          <Button
            onClick={isLoading ? undefined : handleSubmit}
            disabled={!canSend && !isLoading}
            size="icon"
            className={`h-8 w-8 rounded-lg flex-shrink-0 transition-all ${
              isLoading
                ? 'bg-destructive hover:bg-destructive/90 text-white'
                : canSend
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                  : 'bg-muted text-muted-foreground'
            }`}
          >
            {isLoading ? <Square className="h-3.5 w-3.5" /> : <ArrowUp className="h-4 w-4" />}
          </Button>
        </div>
        <p className="text-center text-[11px] text-muted-foreground/60 mt-2">
          WebReco AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
}