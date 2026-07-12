import { create } from 'zustand';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  sessionId: string;
  sidebarOpen: boolean;
  conversations: ConversationMeta[];
  currentConvId: string;

  sendMessage: (content: string) => Promise<void>;
  clearChat: () => void;
  setSidebarOpen: (open: boolean) => void;
  newConversation: () => void;
  switchConversation: (id: string) => void;
}

export interface ConversationMeta {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

let msgIdCounter = 0;
function genId() {
  return `msg-${Date.now()}-${++msgIdCounter}`;
}

function generateTitle(firstMessage: string): string {
  const trimmed = firstMessage.trim();
  if (trimmed.length <= 40) return trimmed;
  return trimmed.slice(0, 40) + '...';
}

// Load conversations from localStorage
function loadConversations(): ConversationMeta[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('webreco-conversations');
    if (!stored) return [];
    const parsed = JSON.parse(stored) as ConversationMeta[];
    return parsed.map(c => ({ ...c, createdAt: new Date(c.createdAt) }));
  } catch {
    return [];
  }
}

function saveConversations(conversations: ConversationMeta[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('webreco-conversations', JSON.stringify(conversations));
  } catch {
    // localStorage might be full
  }
}

export const useChatStore = create<ChatState>((set, get) => {
  const initialConvId = `conv-${Date.now()}`;
  const initialConversations = loadConversations();
  const activeConv = initialConversations.length > 0
    ? initialConversations[initialConversations.length - 1]
    : { id: initialConvId, title: 'New Chat', messages: [], createdAt: new Date() };

  if (initialConversations.length === 0) {
    initialConversations.push(activeConv);
  }

  return {
    messages: activeConv.messages,
    isLoading: false,
    error: null,
    sessionId: activeConv.id,
    sidebarOpen: false,
    conversations: initialConversations,
    currentConvId: activeConv.id,

    sendMessage: async (content: string) => {
      const state = get();
      const userMessage: Message = {
        id: genId(),
        role: 'user',
        content,
        timestamp: new Date(),
      };

      const updatedMessages = [...state.messages, userMessage];
      set({ messages: updatedMessages, isLoading: true, error: null });

      // Update conversation title if it's the first message
      const convs = [...state.conversations];
      const currentConvIndex = convs.findIndex(c => c.id === state.currentConvId);
      if (currentConvIndex >= 0 && convs[currentConvIndex].messages.length === 0) {
        convs[currentConvIndex] = {
          ...convs[currentConvIndex],
          title: generateTitle(content),
          messages: updatedMessages,
        };
        set({ conversations: convs });
        saveConversations(convs);
      }

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: content,
            sessionId: state.sessionId,
          }),
        });

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error || 'Failed to get response');
        }

        const assistantMessage: Message = {
          id: genId(),
          role: 'assistant',
          content: data.response,
          timestamp: new Date(),
        };

        const newMessages = [...updatedMessages, assistantMessage];

        // Update conversation in list
        const updatedConvs = [...(get().conversations)];
        const idx = updatedConvs.findIndex(c => c.id === get().currentConvId);
        if (idx >= 0) {
          updatedConvs[idx] = {
            ...updatedConvs[idx],
            messages: newMessages,
          };
        }

        set({
          messages: newMessages,
          isLoading: false,
          conversations: updatedConvs,
        });
        saveConversations(updatedConvs);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Something went wrong';
        set({ isLoading: false, error: errorMessage });
      }
    },

    clearChat: () => {
      const state = get();
      const updatedConvs = state.conversations.filter(c => c.id !== state.currentConvId);
      saveConversations(updatedConvs);

      const newConvId = `conv-${Date.now()}`;
      const newConv: ConversationMeta = {
        id: newConvId,
        title: 'New Chat',
        messages: [],
        createdAt: new Date(),
      };
      const allConvs = [...updatedConvs, newConv];
      saveConversations(allConvs);

      set({
        messages: [],
        sessionId: newConvId,
        error: null,
        conversations: allConvs,
        currentConvId: newConvId,
      });
    },

    setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),

    newConversation: () => {
      const newConvId = `conv-${Date.now()}`;
      const newConv: ConversationMeta = {
        id: newConvId,
        title: 'New Chat',
        messages: [],
        createdAt: new Date(),
      };
      const allConvs = [...get().conversations, newConv];
      saveConversations(allConvs);

      set({
        messages: [],
        sessionId: newConvId,
        error: null,
        conversations: allConvs,
        currentConvId: newConvId,
        sidebarOpen: false,
      });
    },

    switchConversation: (id: string) => {
      const conv = get().conversations.find(c => c.id === id);
      if (conv) {
        set({
          messages: conv.messages,
          sessionId: conv.id,
          currentConvId: conv.id,
          error: null,
          sidebarOpen: false,
        });
      }
    },
  };
});