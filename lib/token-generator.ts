import { TokenSet } from './figma-parser';

export function generateCSSVariables(tokens: TokenSet): string {
  let css = ':root {\n';

  Object.entries(tokens.colors).forEach(([name, value]) => {
    css += `  --color-${name}: ${value};\n`;
  });

  Object.entries(tokens.gradients).forEach(([name, value]) => {
    css += `  --gradient-${name}: ${value};\n`;
  });

  Object.entries(tokens.radius).forEach(([name, value]) => {
    css += `  --radius-${name}: ${value};\n`;
  });

  Object.entries(tokens.spacing).forEach(([name, value]) => {
    css += `  --spacing-${name}: ${value};\n`;
  });

  Object.entries(tokens.borders).forEach(([name, value]) => {
    css += `  --border-${name}: ${value};\n`;
  });

  Object.entries(tokens.shadows).forEach(([name, value]) => {
    css += `  --shadow-${name}: ${value};\n`;
  });

  Object.entries(tokens.typography).forEach(([name, value]) => {
    css += `  --font-${name}-size: ${value.fontSize};\n`;
    css += `  --font-${name}-line-height: ${value.lineHeight};\n`;
    css += `  --font-${name}-family: ${value.fontFamily};\n`;
  });

  css += '}';
  return css;
}

export function generateUtilityClasses(tokens: TokenSet): string {
  let css = '';

  Object.keys(tokens.colors).forEach((name) => {
    css += `.bg-${name} { background-color: var(--color-${name}); }\n`;
    css += `.text-${name} { color: var(--color-${name}); }\n`;
  });

  Object.keys(tokens.gradients).forEach((name) => {
    css += `.bg-gradient-${name} { background: var(--gradient-${name}); }\n`;
  });

  Object.keys(tokens.radius).forEach((name) => {
    css += `.rounded-${name} { border-radius: var(--radius-${name}); }\n`;
  });

  Object.keys(tokens.shadows).forEach((name) => {
    css += `.shadow-${name} { box-shadow: var(--shadow-${name}); }\n`;
  });

  Object.keys(tokens.typography).forEach((name) => {
    css += `.text-${name} {\n`;
    css += `  font-size: var(--font-${name}-size);\n`;
    css += `  line-height: var(--font-${name}-line-height);\n`;
    css += `  font-family: var(--font-${name}-family);\n`;
    css += `}\n`;
  });

  return css;
}

export function generateTailwindConfig(tokens: TokenSet): string {
  const config = {
    theme: {
      extend: {
        colors: Object.keys(tokens.colors).reduce((acc, name) => {
          acc[name] = `var(--color-${name})`;
          return acc;
        }, {} as any),
        borderRadius: Object.keys(tokens.radius).reduce((acc, name) => {
          acc[name] = `var(--radius-${name})`;
          return acc;
        }, {} as any),
        boxShadow: Object.keys(tokens.shadows).reduce((acc, name) => {
          acc[name] = `var(--shadow-${name})`;
          return acc;
        }, {} as any),
        spacing: Object.keys(tokens.spacing).reduce((acc, name) => {
          acc[name] = `var(--spacing-${name})`;
          return acc;
        }, {} as any),
        fontSize: Object.keys(tokens.typography).reduce((acc, name) => {
          acc[name] = [`var(--font-${name}-size)`, `var(--font-${name}-line-height)`];
          return acc;
        }, {} as any),
      },
    },
  };

  return `module.exports = ${JSON.stringify(config, null, 2)};`;
}

export function generateJSONTokens(tokens: TokenSet): string {
  return JSON.stringify(tokens, null, 2);
}
