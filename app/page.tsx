'use client';

import { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { TokenForm } from '@/components/token-form';
import { OutputTabs } from '@/components/output-tabs';
import { TokenPreview } from '@/components/token-preview';
import { Toaster } from '@/components/ui/sonner';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Paintbrush, Code2, LayoutDashboard, Settings2, Github } from 'lucide-react';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [tokens, setTokens] = useState<any>(null);
  const [outputData, setOutputData] = useState<{
    css: string;
    utilities: string;
    tailwind: string;
    json: string;
  } | null>(null);

  const handleGenerate = async (formData: { fileKey: string; token: string; pageName: string }) => {
    setIsLoading(true);
    try {
      const response = await axios.post('/api/figma', formData);
      
      // Data is now consolidated in a single call
      setOutputData({
        css: response.data.css,
        utilities: response.data.utilities,
        tailwind: response.data.tailwind,
        json: response.data.json,
      });
      setTokens(response.data.raw);
      
      toast.success('Design tokens generated successfully!');
    } catch (error: any) {
      const message = error.response?.data?.error || 'Failed to generate tokens';
      toast.error(message);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-blue-500/30">
      {/* Top Navigation */}
      <nav className="border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-screen-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Paintbrush className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Figma<span className="text-blue-500">Token</span></span>
            <Badge variant="secondary" className="ml-2 bg-zinc-800 text-zinc-400 border-none font-mono text-[10px]">v1.0.0</Badge>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-2">
              <Github className="w-4 h-4" />
              Github
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-64px)]">
        {/* Sidebar Configuration */}
        <aside className="w-full lg:w-[400px] border-r border-zinc-800 p-6 space-y-8 bg-zinc-950/30 overflow-y-auto">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-zinc-400 mb-1">
              <Settings2 className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">Configuration</span>
            </div>
            <h2 className="text-lg font-semibold">Design System Source</h2>
            <p className="text-sm text-zinc-500">Connect your Figma file to extract design tokens automatically.</p>
          </div>
          
          <TokenForm onGenerate={handleGenerate} isLoading={isLoading} />
          
          <Separator className="bg-zinc-800" />
          
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-zinc-300">Supported Tokens</h3>
            <div className="grid grid-cols-2 gap-2">
              {['Colors', 'Typography', 'Shadows', 'Radius', 'Spacing', 'Gradients'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-zinc-500 bg-zinc-900/50 p-2 rounded-md border border-zinc-800/50">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 bg-zinc-950 p-6 lg:p-10 space-y-10 overflow-y-auto">
          {!outputData ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 max-w-md mx-auto py-20">
              <div className="w-20 h-20 bg-zinc-900 rounded-3xl flex items-center justify-center border border-zinc-800 shadow-2xl">
                <LayoutDashboard className="w-10 h-10 text-zinc-700" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">No data generated yet</h2>
                <p className="text-zinc-500">Enter your Figma credentials in the sidebar to fetch and generate your design tokens.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Code Output Section */}
              <section className="space-y-6">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-blue-500/10 rounded-md">
                    <Code2 className="w-4 h-4 text-blue-500" />
                  </div>
                  <h2 className="text-xl font-bold">Generated Code</h2>
                </div>
                <OutputTabs data={outputData} />
              </section>

              <Separator className="bg-zinc-800" />

              {/* Token Preview Section */}
              <section className="space-y-6">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-blue-500/10 rounded-md">
                    <LayoutDashboard className="w-4 h-4 text-blue-500" />
                  </div>
                  <h2 className="text-xl font-bold">Design System Preview</h2>
                </div>
                {tokens && <TokenPreview tokens={tokens} />}
              </section>
            </div>
          )}
        </main>
      </div>
      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
}
