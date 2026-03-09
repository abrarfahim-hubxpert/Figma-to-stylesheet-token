import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { parseFigmaFile } from '@/lib/figma-parser';
import {
  generateCSSVariables,
  generateUtilityClasses,
  generateTailwindConfig,
  generateJSONTokens,
} from '@/lib/token-generator';

function formatRetryTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  return `${Math.floor(seconds / 86400)}d ${Math.floor((seconds % 86400) / 3600)}h`;
}

export async function POST(req: NextRequest) {
  try {
    const { fileKey, token, pageName } = await req.json();

    if (!fileKey || !token) {
      return NextResponse.json(
        { error: 'File Key and Personal Access Token are required' },
        { status: 400 }
      );
    }

    const response = await axios.get(`https://api.figma.com/v1/files/${fileKey}?depth=2`, {
      headers: {
        'X-Figma-Token': token,
      },
    });

    const tokens = parseFigmaFile(response.data, pageName || 'Cover');

    return NextResponse.json({
      css: generateCSSVariables(tokens),
      utilities: generateUtilityClasses(tokens),
      tailwind: generateTailwindConfig(tokens),
      json: generateJSONTokens(tokens),
      raw: tokens
    });
  } catch (error: any) {
    if (error.response?.status === 429) {
      const retryAfterSeconds = parseInt(error.response.headers['retry-after'] || '60', 10);
      const humanTime = formatRetryTime(retryAfterSeconds);
      return NextResponse.json(
        { error: `Figma API Rate Limit exceeded. Please wait ${humanTime}.` },
        { status: 429 }
      );
    }
    
    console.error('Figma API Error:', error.response?.data || error.message);
    return NextResponse.json(
      { error: error.response?.data?.message || 'Failed to fetch Figma file' },
      { status: error.response?.status || 500 }
    );
  }
}
