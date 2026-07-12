'use client';

import React from 'react';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { AlertCircle, Loader2, Sparkles, Shield, Zap, Globe } from 'lucide-react';

export function SignInScreen() {
  const { signInWithGoogle, loading, error } = useAuthStore();

  return (
    <div className="min-h-dvh bg-gradient-to-br from-background via-background to-emerald-50/30 dark:to-emerald-950/20">
      <div className="w-full max-w-md mx-auto px-4 py-16 sm:py-24">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 mb-6 shadow-xl shadow-emerald-500/25">
            <span className="text-white text-3xl font-bold">W</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">WebReco AI</h1>
          <p className="text-muted-foreground text-base">
            Sign in to start chatting with your AI assistant
          </p>
        </div>

        {/* Sign In Card */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
          {/* Google Sign In Button */}
          <Button
            onClick={signInWithGoogle}
            disabled={loading}
            className="w-full h-12 text-base font-medium gap-3 bg-white dark:bg-card border-2 border-gray-200 dark:border-border text-gray-700 dark:text-foreground hover:bg-gray-50 dark:hover:bg-accent rounded-xl transition-all hover:shadow-md"
            size="lg"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            )}
            {loading ? 'Signing in...' : 'Continue with Google'}
          </Button>

          {/* Error Message */}
          {error && (
            <div className="mt-4 flex items-start gap-2 text-destructive text-sm bg-destructive/10 rounded-lg px-3 py-2.5">
              <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">WebReco Features</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 rounded-xl bg-muted/50">
              <Sparkles className="h-5 w-5 mx-auto mb-1.5 text-emerald-600" />
              <span className="text-xs font-medium text-foreground">AI Chat</span>
            </div>
            <div className="text-center p-3 rounded-xl bg-muted/50">
              <Zap className="h-5 w-5 mx-auto mb-1.5 text-emerald-600" />
              <span className="text-xs font-medium text-foreground">Code Gen</span>
            </div>
            <div className="text-center p-3 rounded-xl bg-muted/50">
              <Globe className="h-5 w-5 mx-auto mb-1.5 text-emerald-600" />
              <span className="text-xs font-medium text-foreground">Websites</span>
            </div>
          </div>
        </div>

        {/* Security note */}
        <div className="flex items-center justify-center gap-1.5 mt-5 text-xs text-muted-foreground">
          <Shield className="h-3.5 w-3.5" />
          <span>Secured by Firebase Authentication</span>
        </div>

        {/* Setup hint */}
        <p className="text-center text-[11px] text-muted-foreground/60 mt-3 max-w-sm mx-auto leading-relaxed">
          To use Google Sign-In, configure your Firebase project credentials in <code className="bg-muted px-1 rounded text-[10px]">.env.local</code>.{' '}
          <button
            onClick={() => {
              const el = document.getElementById('setup-instructions');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-emerald-600 hover:underline"
          >
            See setup guide below
          </button>
        </p>

        {/* Setup Instructions (collapsible) */}
        <details className="mt-4 bg-card border border-border rounded-xl overflow-hidden">
          <summary className="px-4 py-2.5 text-xs font-medium text-muted-foreground cursor-pointer hover:bg-muted/50 transition-colors">
            Firebase Setup Guide
          </summary>
          <div id="setup-instructions" className="px-4 pb-4 text-xs text-muted-foreground space-y-3 border-t border-border pt-3">
            <div>
              <p className="font-medium text-foreground mb-1">1. Create a Firebase Project</p>
              <p>Go to <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">console.firebase.google.com</a> and create a new project.</p>
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">2. Enable Google Auth</p>
              <p>Go to Authentication &rarr; Sign-in method &rarr; Enable Google.</p>
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">3. Add your domain to Authorized Domains</p>
              <p>In Authentication &rarr; Settings, add your app&apos;s domain (e.g., localhost, your-domain.com).</p>
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">4. Get your config</p>
              <p>Go to Project Settings &rarr; General &rarr; Your apps &rarr; Web app.</p>
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">5. Create .env.local</p>
              <pre className="bg-muted rounded-lg p-3 mt-1.5 overflow-x-auto text-[11px] leading-relaxed">{`NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id`}</pre>
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">6. Restart the dev server</p>
              <p>After saving .env.local, restart the dev server for changes to take effect.</p>
            </div>
          </div>
        </details>
      </div>
    </div>
  );
}