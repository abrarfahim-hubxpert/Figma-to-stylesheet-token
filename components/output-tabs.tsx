'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CodeBlock } from './code-block';

interface OutputTabsProps {
  data: {
    css: string;
    utilities: string;
    tailwind: string;
    json: string;
  } | null;
}

export function OutputTabs({ data }: OutputTabsProps) {
  if (!data) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      <Tabs defaultValue="css" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-zinc-900 border border-zinc-800">
          <TabsTrigger value="css" className="data-[state=active]:bg-zinc-800">CSS Variables</TabsTrigger>
          <TabsTrigger value="utilities" className="data-[state=active]:bg-zinc-800">Utility Classes</TabsTrigger>
          <TabsTrigger value="tailwind" className="data-[state=active]:bg-zinc-800">Tailwind Config</TabsTrigger>
          <TabsTrigger value="json" className="data-[state=active]:bg-zinc-800">JSON Tokens</TabsTrigger>
        </TabsList>
        <TabsContent value="css">
          <CodeBlock code={data.css} language="css" filename="variables.css" />
        </TabsContent>
        <TabsContent value="utilities">
          <CodeBlock code={data.utilities} language="css" filename="utilities.css" />
        </TabsContent>
        <TabsContent value="tailwind">
          <CodeBlock code={data.tailwind} language="javascript" filename="tailwind.config.js" />
        </TabsContent>
        <TabsContent value="json">
          <CodeBlock code={data.json} language="json" filename="tokens.json" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
