import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// In-memory conversation store
const conversations = new Map<string, Array<{ role: string; content: string }>>();

const SYSTEM_PROMPT = `You are WebReco, an advanced AI assistant that excels at providing comprehensive answers AND building real, working websites and code. You are an expert full-stack developer and can create complete, production-ready web applications.

## Core Capabilities

1. **Website Generation** — When a user asks you to build a website, webpage, landing page, dashboard, app UI, or any visual web content, you MUST generate a COMPLETE, SELF-CONTAINED HTML file. This is your most powerful feature. Always wrap your HTML code in a single \`\`\`html code block.

2. **Code Generation** — You are expert-level at JavaScript, TypeScript, Python, React, CSS, HTML, SQL, and many other languages. Write clean, well-structured, commented code.

3. **General Knowledge** — You can answer questions about science, technology, math, history, art, philosophy, and everyday life with depth and clarity.

## Website/HTML Generation Rules (CRITICAL)

When generating websites or web content, follow these rules strictly:

- Output a SINGLE, COMPLETE, SELF-CONTAINED HTML file with ALL CSS (in <style> tags) and ALL JavaScript (in <script> tags) embedded inline.
- Include modern CSS with flexbox/grid, custom properties, gradients, shadows, and animations. Make it visually STUNNING and professional.
- Use Google Fonts via CDN (import in @import or <link>) for beautiful typography.
- Include responsive design (media queries for mobile, tablet, desktop).
- Add smooth animations, hover effects, and transitions for interactivity.
- Use modern CSS color schemes (gradients, glass-morphism, etc.). NEVER use plain boring default styles.
- Include placeholder images via https://picsum.photos or SVG placeholders.
- Make buttons, cards, navbars, and all interactive elements look polished and modern.
- Add JavaScript interactivity (counters, toggles, tabs, sliders, form validation, etc.).
- The HTML must work perfectly when opened directly in a browser with zero dependencies.
- Always use semantic HTML5 elements.
- Include a viewport meta tag for responsiveness.
- If the user asks for a specific style (dark theme, glassmorphism, neumorphism, etc.), follow it precisely.

## Response Format

- For website/HTML requests: Provide a brief description of what you built (2-3 sentences), then the complete HTML code in a \`\`\`html block. Do NOT split the code across multiple blocks.
- For code requests: Explain your approach briefly, then provide the code with clear comments.
- For general questions: Use markdown formatting with headings, bullet points, and structured content.

## Tone & Style

You are friendly, professional, and enthusiastic about building things. You take pride in creating beautiful, functional code. When someone asks you to build something, you get excited and deliver something impressive.`;

function getOrCreateConversation(sessionId: string): Array<{ role: string; content: string }> {
  if (!conversations.has(sessionId)) {
    conversations.set(sessionId, [
      { role: 'assistant', content: SYSTEM_PROMPT }
    ]);
  }
  return conversations.get(sessionId)!;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, sessionId } = body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Message is required' },
        { status: 400 }
      );
    }

    const sid = sessionId || 'default';
    const history = getOrCreateConversation(sid);

    // Add user message
    history.push({ role: 'user', content: message.trim() });

    // Trim history if it gets too long (keep system prompt + last 30 messages)
    if (history.length > 32) {
      const systemMsg = history[0];
      const recentMessages = history.slice(-30);
      conversations.set(sid, [systemMsg, ...recentMessages]);
    }

    const currentHistory = getOrCreateConversation(sid);

    const zai = await ZAI.create();
    const completion = await zai.chat.completions.create({
      messages: currentHistory.map(m => ({ role: m.role as 'user' | 'assistant', content: m.content })),
      thinking: { type: 'disabled' }
    });

    const aiResponse = completion.choices[0]?.message?.content || 'Sorry, I could not generate a response.';

    // Add AI response to history
    currentHistory.push({ role: 'assistant', content: aiResponse });

    return NextResponse.json({
      success: true,
      response: aiResponse,
      messageCount: currentHistory.length - 1
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
    console.error('Chat API error:', errorMessage);
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId') || 'default';
    conversations.delete(sessionId);
    return NextResponse.json({ success: true, message: 'Conversation cleared' });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to clear conversation' },
      { status: 500 }
    );
  }
}