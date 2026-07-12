'use client';

import React from 'react';
import { Sparkles, Code, BookOpen, Lightbulb, Globe, PenTool, Layout, Palette, Monitor } from 'lucide-react';

interface WelcomeScreenProps {
  onSuggestionClick: (text: string) => void;
}

const suggestions = [
  {
    icon: <Layout className="h-4 w-4" />,
    title: 'Build a website',
    prompt: 'Create a stunning modern landing page for a SaaS product called "FlowSync" - a team collaboration tool. Include a hero section, features grid, pricing cards, testimonials, and a footer. Use a dark theme with purple gradients and glassmorphism.',
    featured: true,
  },
  {
    icon: <Monitor className="h-4 w-4" />,
    title: 'Dashboard UI',
    prompt: 'Build a beautiful analytics dashboard with a sidebar navigation, stat cards showing revenue/users/orders, a line chart area, a recent activity table, and a notification bell. Use a clean dark theme with emerald accents.',
    featured: true,
  },
  {
    icon: <Palette className="h-4 w-4" />,
    title: 'Portfolio site',
    prompt: 'Create a creative personal portfolio website for a developer. Include an animated hero with typing effect, project cards with hover effects, skills section with progress bars, and a contact form. Use a minimalist dark design with cyan accents.',
  },
  {
    icon: <Code className="h-4 w-4" />,
    title: 'Write code',
    prompt: 'Write a Python function to find all prime numbers up to N using the Sieve of Eratosthenes',
  },
  {
    icon: <BookOpen className="h-4 w-4" />,
    title: 'Explain a concept',
    prompt: 'Explain how neural networks work in simple terms, as if I am a beginner',
  },
  {
    icon: <Lightbulb className="h-4 w-4" />,
    title: 'Brainstorm ideas',
    prompt: 'Give me 10 creative startup ideas in the AI and healthcare space',
  },
  {
    icon: <PenTool className="h-4 w-4" />,
    title: 'Help me write',
    prompt: 'Help me write a professional email to request a meeting with a potential client',
  },
  {
    icon: <Globe className="h-4 w-4" />,
    title: 'Explore topics',
    prompt: 'What are the most important breakthroughs in quantum computing in 2025?',
  },
];

export function WelcomeScreen({ onSuggestionClick }: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        {/* Logo / Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 mb-5 shadow-lg shadow-emerald-500/20">
            <span className="text-white text-2xl font-bold">W</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Hi, I&apos;m WebReco
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
            I can answer questions, write code, and <span className="text-emerald-600 font-medium">build complete websites</span> with live preview. Try asking me to create something!
          </p>
        </div>

        {/* Featured Suggestions */}
        <div className="mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {suggestions.filter(s => s.featured).map((s) => (
              <button
                key={s.title}
                onClick={() => onSuggestionClick(s.prompt)}
                className="flex items-start gap-3 p-3.5 rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-500/5 dark:to-teal-500/5 hover:from-emerald-100/70 hover:to-teal-100/70 dark:hover:from-emerald-500/10 dark:hover:to-teal-500/10 hover:border-emerald-500/50 transition-all text-left group"
              >
                <div className="flex-shrink-0 mt-0.5 w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-500/20 transition-colors">
                  {s.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                    {s.title}
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.5 rounded-full font-medium">LIVE PREVIEW</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                    {s.prompt}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Regular Suggestions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {suggestions.filter(s => !s.featured).map((s) => (
            <button
              key={s.title}
              onClick={() => onSuggestionClick(s.prompt)}
              className="flex items-start gap-3 p-3 rounded-xl border border-border bg-card hover:bg-accent/50 hover:border-emerald-500/30 transition-all text-left group"
            >
              <div className="flex-shrink-0 mt-0.5 w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground group-hover:text-emerald-600 group-hover:bg-emerald-50 transition-colors">
                {s.icon}
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">{s.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                  {s.prompt}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}