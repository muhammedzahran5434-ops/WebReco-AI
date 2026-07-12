'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { useChatStore } from '@/store/chat-store';
import { useAuthStore, initAuthListener } from '@/store/auth-store';
import { ChatMessage } from '@/components/chat/chat-message';
import { ChatInput } from '@/components/chat/chat-input';
import { Sidebar, SidebarToggle } from '@/components/chat/sidebar';
import { TypingIndicator } from '@/components/chat/typing-indicator';
import { WelcomeScreen } from '@/components/chat/welcome-screen';
import { CodePreviewPanel } from '@/components/chat/code-preview-panel';
import { SignInScreen } from '@/components/auth/sign-in-screen';
import { UserMenu } from '@/components/auth/user-menu';
import { AlertCircle, Loader2 } from 'lucide-react';

export default function Home() {
  const { user, initialized } = useAuthStore();
  const { messages, isLoading, error, sendMessage, setSidebarOpen } = useChatStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [previewCode, setPreviewCode] = useState<string | null>(null);

  // Initialize Firebase auth listener
  useEffect(() => {
    initAuthListener();
  }, []);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Close sidebar on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setSidebarOpen]);

  // Escape to close preview
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && previewCode) {
        setPreviewCode(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewCode]);

  const handleSend = useCallback((content: string) => {
    sendMessage(content);
  }, [sendMessage]);

  const handlePreview = useCallback((htmlCode: string) => {
    setPreviewCode(htmlCode);
  }, []);

  // Loading state while Firebase initializes
  if (!initialized) {
    return (
      <div className="h-dvh flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <span className="text-white text-lg font-bold">W</span>
          </div>
          <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
        </div>
      </div>
    );
  }

  // Show sign-in screen if not authenticated
  if (!user) {
    return <SignInScreen />;
  }

  // Authenticated: show chat
  const hasMessages = messages.length > 0;

  return (
    <div className="h-dvh flex bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 h-full">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/80 backdrop-blur-sm z-10">
          <div className="flex items-center gap-2">
            <SidebarToggle />
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">W</span>
            </div>
            <span className="text-sm font-semibold">WebReco</span>
            <span className="text-[10px] text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium">
              + Code
            </span>
          </div>

          {/* User Menu */}
          <UserMenu />
        </header>

        {/* Messages Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {!hasMessages ? (
            <WelcomeScreen onSuggestionClick={handleSend} />
          ) : (
            <div className="py-4">
              {messages.map((msg) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  onPreview={handlePreview}
                />
              ))}
              {isLoading && <TypingIndicator />}
              {error && (
                <div className="max-w-3xl mx-auto px-4 sm:px-6 py-2">
                  <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 rounded-lg px-3 py-2">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span>{error}. Please try again.</span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <ChatInput onSend={handleSend} isLoading={isLoading} />
      </main>

      {/* Code Preview Overlay */}
      {previewCode && (
        <CodePreviewPanel
          htmlCode={previewCode}
          onClose={() => setPreviewCode(null)}
        />
      )}
    </div>
  );
}