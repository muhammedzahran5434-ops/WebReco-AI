'use client';

import React from 'react';

export function TypingIndicator() {
  return (
    <div className="w-full">
      <div className="max-w-3xl mx-auto px-4 py-5 sm:px-6">
        <div className="flex gap-4">
          <div className="flex-shrink-0 mt-0.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">W</span>
            </div>
          </div>
          <div className="flex-1">
            <div className="text-xs font-medium text-muted-foreground mb-1.5">WebReco</div>
            <div className="flex items-center gap-1.5 py-1">
              <span className="typing-dot" style={{ animationDelay: '0ms' }} />
              <span className="typing-dot" style={{ animationDelay: '150ms' }} />
              <span className="typing-dot" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}