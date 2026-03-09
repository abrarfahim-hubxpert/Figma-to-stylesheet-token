'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Key, FileText, Layout } from 'lucide-react';

interface TokenFormProps {
  onGenerate: (data: { fileKey: string; token: string; pageName: string }) => Promise<void>;
  isLoading: boolean;
}

export function TokenForm({ onGenerate, isLoading }: TokenFormProps) {
  const [fileKey, setFileKey] = useState('');
  const [token, setToken] = useState('');
  const [pageName, setPageName] = useState('Cover');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({ fileKey, token, pageName });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="token" className="text-xs text-zinc-500 flex items-center gap-2">
          <Key className="w-3 h-3" />
          Figma Access Token
        </Label>
        <Input
          id="token"
          type="password"
          placeholder="figd_..."
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="bg-zinc-900/50 border-zinc-800 focus:ring-1 focus:ring-blue-500 h-10 text-sm"
          required
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="fileKey" className="text-xs text-zinc-500 flex items-center gap-2">
          <FileText className="w-3 h-3" />
          Figma File Key
        </Label>
        <Input
          id="fileKey"
          placeholder="e.g. 8p..."
          value={fileKey}
          onChange={(e) => setFileKey(e.target.value)}
          className="bg-zinc-900/50 border-zinc-800 focus:ring-1 focus:ring-blue-500 h-10 text-sm"
          required
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="pageName" className="text-xs text-zinc-500 flex items-center gap-2">
          <Layout className="w-3 h-3" />
          Target Page (Optional)
        </Label>
        <Input
          id="pageName"
          placeholder="Cover"
          value={pageName}
          onChange={(e) => setPageName(e.target.value)}
          className="bg-zinc-900/50 border-zinc-800 focus:ring-1 focus:ring-blue-500 h-10 text-sm"
        />
      </div>
      
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-11 shadow-lg shadow-blue-900/20"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          'Generate Tokens'
        )}
      </Button>
    </form>
  );
}
