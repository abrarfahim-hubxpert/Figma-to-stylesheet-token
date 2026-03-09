import { normalizeName } from './name-normalizer';

export interface TokenSet {
  colors: Record<string, string>;
  gradients: Record<string, string>;
  typography: Record<string, TypographyToken>;
  shadows: Record<string, string>;
  radius: Record<string, string>;
  spacing: Record<string, string>;
  borders: Record<string, string>;
}

export interface TypographyToken {
  fontSize: string;
  lineHeight: string;
  fontFamily: string;
  fontWeight: number;
  isFree: boolean | null; // null means unknown
}

export function parseFigmaFile(data: any, pageName: string = 'Cover'): TokenSet {
  const tokens: TokenSet = {
    colors: {},
    gradients: {},
    typography: {},
    shadows: {},
    radius: {},
    spacing: {},
    borders: {},
  };

  const stylesMetadata = data.styles || {};
  const styleValuesFound = new Set<string>();

  // Known list of common commercial-free font families (Google Fonts, System Fonts)
  const commonFreeFonts = [
    'inter', 'roboto', 'open sans', 'lato', 'montserrat', 'oswald', 'source sans pro', 
    'poppins', 'playfair display', 'nunito', 'ubuntu', 'raleway', 'merriweather',
    'arial', 'helvetica', 'times new roman', 'courier new', 'georgia', 'verdana'
  ];

  traverseNodes(data.document, (node: any) => {
    if (node.styles) {
      Object.entries(node.styles).forEach(([type, styleId]) => {
        const id = styleId as string;
        if (styleValuesFound.has(id)) return;

        const metadata = stylesMetadata[id];
        if (!metadata) return;

        const name = normalizeName(metadata.name);

        if (metadata.styleType === 'FILL') {
          if (processFills(node.fills, name, tokens)) {
            styleValuesFound.add(id);
          }
        } else if (metadata.styleType === 'TEXT') {
          if (processTypography(node.style, name, tokens, commonFreeFonts)) {
            styleValuesFound.add(id);
          }
        } else if (metadata.styleType === 'EFFECT') {
          if (processEffects(node.effects, name, tokens)) {
            styleValuesFound.add(id);
          }
        }
      });
    }

    const nodeName = node.name.toLowerCase();
    
    if (node.cornerRadius !== undefined && (nodeName.includes('radius') || nodeName.includes('corner'))) {
      tokens.radius[normalizeName(node.name)] = `${node.cornerRadius}px`;
    }

    if (node.itemSpacing !== undefined && (nodeName.includes('spacing') || nodeName.includes('gap') || nodeName.includes('padding'))) {
      tokens.spacing[normalizeName(node.name)] = `${node.itemSpacing}px`;
    }

    if (node.strokeWeight !== undefined && (nodeName.includes('border') || nodeName.includes('stroke'))) {
      tokens.borders[normalizeName(node.name)] = `${node.strokeWeight}px`;
    }
  });

  return tokens;
}

function traverseNodes(node: any, callback: (node: any) => void) {
  callback(node);
  if (node.children) {
    node.children.forEach((child: any) => traverseNodes(child, callback));
  }
}

function processFills(fills: any[], name: string, tokens: TokenSet): boolean {
  if (!fills || fills.length === 0) return false;
  
  const fill = fills.find(f => f.visible !== false);
  if (!fill) return false;

  if (fill.type === 'SOLID') {
    const { r, g, b } = fill.color;
    const a = fill.opacity ?? 1;
    const hex = rgbToHex(r, g, b);
    tokens.colors[name] = a < 1 ? `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a.toFixed(2)})` : hex;
    return true;
  } else if (fill.type.includes('GRADIENT')) {
    tokens.gradients[name] = parseGradient(fill);
    return true;
  }
  return false;
}

function processTypography(style: any, name: string, tokens: TokenSet, freeFonts: string[]): boolean {
  if (!style || !style.fontSize) return false;
  
  const fontFamily = style.fontFamily;
  const isFree = freeFonts.some(f => fontFamily.toLowerCase().includes(f));

  tokens.typography[name] = {
    fontSize: `${style.fontSize}px`,
    lineHeight: style.lineHeightPercentFontSize ? `${Math.round(style.lineHeightPercentFontSize)}%` : `${Math.round(style.lineHeightPx)}px`,
    fontFamily: fontFamily,
    fontWeight: style.fontWeight,
    isFree: isFree
  };
  return true;
}

function processEffects(effects: any[], name: string, tokens: TokenSet): boolean {
  if (!effects || effects.length === 0) return false;
  const shadowEffects = effects.filter(e => (e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW') && e.visible !== false);
  if (shadowEffects.length > 0) {
    tokens.shadows[name] = shadowEffects.map(e => {
      const { r, g, b, a } = e.color;
      const color = `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a.toFixed(2)})`;
      return `${e.type === 'INNER_SHADOW' ? 'inset ' : ''}${e.offset.x}px ${e.offset.y}px ${e.radius}px ${e.spread || 0}px ${color}`;
    }).join(', ');
    return true;
  }
  return false;
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (c: number) => Math.round(c * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function parseGradient(fill: any): string {
  const type = fill.type === 'GRADIENT_LINEAR' ? 'linear-gradient' : 'radial-gradient';
  const stops = fill.gradientStops.map((stop: any) => {
    const { r, g, b, a } = stop.color;
    const color = `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a.toFixed(2)})`;
    return `${color} ${Math.round(stop.position * 100)}%`;
  }).join(', ');
  
  const angle = fill.type === 'GRADIENT_LINEAR' ? '90deg, ' : '';
  return `${type}(${angle}${stops})`;
}
