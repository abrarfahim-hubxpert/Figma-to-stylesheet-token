'use client';

import { useEffect, useState } from 'react';
import { createHighlighter, type Highlighter } from 'shiki';
import { Copy, Check, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface CodeBlockProps {
  code: string;
  language: string;
  filename: string;
}

let highlighterInstance: Highlighter | null = null;

export function CodeBlock({ code, language, filename }: CodeBlockProps) {
  const [highlightedCode, setHighlightedCode] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    async function initHighlighter() {
      if (!highlighterInstance) {
        highlighterInstance = await createHighlighter({
          themes: ['nord'],
          langs: ['css', 'javascript', 'json'],
        });
      }
      setIsLoaded(true);
    }
    initHighlighter();
  }, []);

  useEffect(() => {
    if (isLoaded && highlighterInstance && code) {
      try {
        const html = highlighterInstance.codeToHtml(code, {
          lang: language,
          theme: 'nord',
        });
        setHighlightedCode(html);
      } catch (err) {
        console.error('Shiki error:', err);
        setHighlightedCode(`<code>${code}</code>`);
      }
    }
  }, [isLoaded, code, language]);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success('Code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFile = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`${filename} downloaded!`);
  };

  return (
    <div className="relative group mt-4 overflow-hidden rounded-md border border-zinc-800 bg-zinc-950">
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
        <span className="text-xs font-mono text-zinc-400">{filename}</span>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={copyToClipboard}
            className="h-8 px-2 text-zinc-400 hover:text-white"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={downloadFile}
            className="h-8 px-2 text-zinc-400 hover:text-white"
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div
        className="p-4 overflow-auto max-h-[500px] text-sm font-mono"
        dangerouslySetInnerHTML={{ __html: highlightedCode || `<code>${code}</code>` }}
      />
    </div>
  );
}
