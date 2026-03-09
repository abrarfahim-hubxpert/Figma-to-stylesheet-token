'use client';

import { useState } from 'react';
import { TokenSet } from '@/lib/figma-parser';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, AlertCircle, Globe } from 'lucide-react';

interface TokenPreviewProps {
  tokens: TokenSet;
}

export function TokenPreview({ tokens }: TokenPreviewProps) {
  const [openValues, setOpenValues] = useState<string[]>(['colors', 'typography', 'layout']);

  return (
    <div className="space-y-6">
      <Accordion 
        value={openValues} 
        onValueChange={(val) => setOpenValues(val as string[])}
        className="w-full space-y-4"
      >
        {/* Colors Preview */}
        {Object.keys(tokens.colors).length > 0 && (
          <AccordionItem value="colors" className="border border-zinc-800 bg-zinc-900/20 rounded-xl px-4 overflow-hidden">
            <AccordionTrigger className="hover:no-underline py-4">
              <span className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Color Palette</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 pt-2">
                {Object.entries(tokens.colors).map(([name, value]) => (
                  <div key={name} className="group space-y-2">
                    <div 
                      className="h-16 w-full rounded-lg border border-zinc-800 shadow-inner group-hover:scale-105 transition-transform duration-200" 
                      style={{ backgroundColor: value }}
                    />
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-zinc-300 truncate uppercase">{name.replace(/-/g, ' ')}</p>
                      <p className="text-[10px] font-mono text-zinc-500 truncate">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {/* Typography Preview with License Badge */}
        {Object.keys(tokens.typography).length > 0 && (
          <AccordionItem value="typography" className="border border-zinc-800 bg-zinc-900/20 rounded-xl px-4 overflow-hidden">
            <AccordionTrigger className="hover:no-underline py-4">
              <span className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Typography Scale</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <div className="space-y-6 pt-2">
                {Object.entries(tokens.typography).map(([name, style]) => (
                  <div key={name} className="border-b border-zinc-800/50 pb-6 last:border-0 last:pb-0">
                    <div className="flex justify-between items-center mb-4">
                       <div className="space-y-1">
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">{name}</span>
                          <span className="text-xs font-semibold text-zinc-300">{style.fontFamily}</span>
                       </div>
                       
                       <div className="flex items-center gap-3">
                         {style.isFree !== null && (
                           <Badge 
                            variant="outline" 
                            className={`text-[10px] py-0 h-5 border-none flex gap-1 items-center ${
                              style.isFree 
                                ? 'bg-emerald-500/10 text-emerald-500' 
                                : 'bg-amber-500/10 text-amber-500'
                            }`}
                           >
                             {style.isFree ? (
                               <><CheckCircle2 className="w-3 h-3" /> Free for Commercial Use</>
                             ) : (
                               <><AlertCircle className="w-3 h-3" /> Check License</>
                             )}
                           </Badge>
                         )}
                         <span className="text-[10px] font-mono text-zinc-600">{style.fontSize} / {style.lineHeight}</span>
                       </div>
                    </div>
                    <p 
                      style={{ 
                        fontSize: style.fontSize, 
                        lineHeight: style.lineHeight,
                        fontFamily: style.fontFamily,
                        fontWeight: style.fontWeight
                      }}
                      className="text-zinc-100 truncate"
                    >
                      The quick brown fox jumps over the lazy dog
                    </p>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {/* Radius & Spacing Preview */}
        {(Object.keys(tokens.radius).length > 0 || Object.keys(tokens.spacing).length > 0) && (
          <AccordionItem value="layout" className="border border-zinc-800 bg-zinc-900/20 rounded-xl px-4 overflow-hidden">
            <AccordionTrigger className="hover:no-underline py-4">
              <span className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Layout & Radius</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                {/* Radius */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold text-zinc-500 uppercase">Border Radius</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(tokens.radius).map(([name, value]) => (
                      <div key={name} className="flex items-center gap-3 bg-zinc-950 p-2 rounded-lg border border-zinc-800/50">
                        <div className="w-10 h-10 bg-blue-600/20 border border-blue-500/30" style={{ borderRadius: value }} />
                        <div className="space-y-0.5">
                          <p className="text-[10px] font-bold text-zinc-300 truncate">{name}</p>
                          <p className="text-[10px] font-mono text-zinc-500">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Spacing */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold text-zinc-500 uppercase">Spacing / Gaps</h4>
                  <div className="space-y-2">
                    {Object.entries(tokens.spacing).map(([name, value]) => (
                      <div key={name} className="flex items-center gap-3 bg-zinc-950 p-2 rounded-lg border border-zinc-800/50">
                        <div className="bg-blue-500/20 h-4 border-x border-blue-500/50" style={{ width: value }} />
                        <div className="flex justify-between flex-1">
                          <p className="text-[10px] font-bold text-zinc-300">{name}</p>
                          <p className="text-[10px] font-mono text-zinc-500">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        )}
      </Accordion>
    </div>
  );
}
