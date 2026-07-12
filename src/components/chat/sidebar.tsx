'use client';

import React from 'react';
import { MessageSquarePlus, Trash2, X, PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useChatStore } from '@/store/chat-store';
import { useAuthStore } from '@/store/auth-store';
import { LogOut } from 'lucide-react';

export function Sidebar() {
  const {
    sidebarOpen,
    setSidebarOpen,
    conversations,
    currentConvId,
    newConversation,
    switchConversation,
    clearChat,
  } = useChatStore();
  const { user, signOut } = useAuthStore();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-[280px] bg-card border-r border-border flex flex-col transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-3">
          <h2 className="text-sm font-semibold text-foreground">Conversations</h2>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* New Chat Button */}
        <div className="px-3 pb-2">
          <Button
            variant="outline"
            className="w-full justify-start gap-2 text-sm h-9 border-dashed"
            onClick={newConversation}
          >
            <MessageSquarePlus className="h-4 w-4" />
            New Chat
          </Button>
        </div>

        <Separator className="my-1" />

        {/* Conversation List */}
        <ScrollArea className="flex-1 px-2 py-2">
          <div className="space-y-0.5">
            {conversations
              .slice()
              .reverse()
              .map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => switchConversation(conv.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors group flex items-center gap-2 ${
                    currentConvId === conv.id
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground/80 hover:bg-accent/50'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-[13px]">{conv.title}</p>
                    {conv.messages.length > 0 && (
                      <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                        {conv.messages[conv.messages.length - 1].content.slice(0, 50)}
                      </p>
                    )}
                  </div>
                </button>
              ))}
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="p-3 border-t border-border space-y-1">
          {user && (
            <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg bg-muted/50 mb-1">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || ''}
                  className="w-7 h-7 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-xs font-bold">
                  {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate">
                  {user.displayName || user.email?.split('@')[0]}
                </p>
                <p className="text-[10px] text-muted-foreground truncate">
                  {user.email}
                </p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive text-sm h-8"
            onClick={clearChat}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete current chat
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive text-sm h-8"
            onClick={signOut}
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </Button>
        </div>
      </aside>
    </>
  );
}

export function SidebarToggle() {
  const { setSidebarOpen } = useChatStore();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-8 w-8"
      onClick={() => setSidebarOpen(true)}
      aria-label="Open sidebar"
    >
      <PanelLeft className="h-4 w-4" />
    </Button>
  );
}