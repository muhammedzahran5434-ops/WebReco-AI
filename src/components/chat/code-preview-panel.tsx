'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X, Maximize2, Minimize2, ExternalLink, Smartphone, Monitor, Tablet } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CodePreviewPanelProps {
  htmlCode: string;
  onClose: () => void;
}

const VIEWPORT_PRESETS = {
  desktop: { width: '100%', label: 'Desktop', icon: Monitor },
  tablet: { width: '768px', label: 'Tablet', icon: Tablet },
  mobile: { width: '375px', label: 'Mobile', icon: Smartphone },
};

export function CodePreviewPanel({ htmlCode, onClose }: CodePreviewPanelProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [viewport, setViewport] = useState<keyof typeof VIEWPORT_PRESETS>('desktop');
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(htmlCode);
        doc.close();
      }
    }
  }, [htmlCode]);

  const handleOpenInNewTab = () => {
    const blob = new Blob([htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const currentPreset = VIEWPORT_PRESETS[viewport];
  const IconComponent = currentPreset.icon;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col bg-background transition-all duration-300 ${
        isFullscreen ? '' : 'inset-4 rounded-2xl border border-border shadow-2xl'
      }`}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-card">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="h-5 w-px bg-border mx-1" />
          <span className="text-sm font-medium text-foreground">Live Preview</span>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {currentPreset.label}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {/* Viewport Switcher */}
          <div className="flex items-center bg-muted rounded-lg p-0.5 mr-2">
            {(Object.keys(VIEWPORT_PRESETS) as Array<keyof typeof VIEWPORT_PRESETS>).map((key) => {
              const preset = VIEWPORT_PRESETS[key];
              const PIcon = preset.icon;
              const isActive = viewport === key;
              return (
                <Button
                  key={key}
                  variant="ghost"
                  size="icon"
                  className={`h-7 w-7 ${isActive ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                  onClick={() => setViewport(key)}
                  title={preset.label}
                >
                  <PIcon className="h-3.5 w-3.5" />
                </Button>
              );
            })}
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            onClick={handleOpenInNewTab}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Open in new tab</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={toggleFullscreen}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 flex items-start justify-center bg-muted/30 overflow-auto p-0">
        <div
          className="h-full bg-white transition-all duration-300 ease-in-out"
          style={{
            width: viewport === 'desktop' ? '100%' : VIEWPORT_PRESETS[viewport].width,
            maxWidth: '100%',
          }}
        >
          <iframe
            ref={iframeRef}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
            title="Code Preview"
          />
        </div>
      </div>
    </div>
  );
}