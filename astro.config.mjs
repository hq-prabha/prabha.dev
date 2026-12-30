import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import expressiveCode from 'astro-expressive-code';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkCallouts from './src/plugins/remark-callouts.mjs';
import remarkHighlight from './src/plugins/remark-highlight.mjs';
import remarkMermaid from './src/plugins/remark-mermaid.mjs';

export default defineConfig({
  site: 'https://prabha.dev',
  trailingSlash: 'ignore',
  integrations: [
    expressiveCode({
      themes: ['github-light', 'github-dark-dimmed'],
      themeCssSelector: (theme) =>
        theme.name === 'github-dark-dimmed'
          ? '[data-theme="dark"]'
          : ':root:not([data-theme="dark"])',
      styleOverrides: {
        borderRadius: '0.5rem',
        codeFontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
        codeFontSize: '0.875rem',
        codeLineHeight: '1.65',
        frames: {
          shadowColor: 'transparent',
        },
      },
    }),
    mdx(),
    sitemap(),
  ],
  markdown: {
    remarkPlugins: [
      remarkMermaid,
      remarkCallouts,
      remarkHighlight,
      remarkMath,
    ],
    rehypePlugins: [rehypeKatex],
  },
  redirects: {
    '/writing/2025/12/21/claude-agent-sdk-vs-google-adk': '/writing/claude-agent-sdk-vs-google-adk',
    '/writing/2025/12/05/evolution-ai-coding': '/writing/evolution-ai-coding',
    '/writing/2025/10/04/agents-in-gcp': '/writing/agents-in-gcp',
    '/writing/2025/05/13/the-language-of-agents': '/writing/the-language-of-agents',
    '/writing/2024/08/18/building-obsidian-kb-chatbot': '/writing/building-obsidian-kb-chatbot-part-2',
    '/writing/2024/04/29/building-obsidian-kb-chatbot': '/writing/building-obsidian-kb-chatbot',
    '/writing/2024/04/19/quantized-llm-models': '/writing/quantized-llm-models',
    '/writing/2024/03/19/lets-build-gpt-from-scratch': '/writing/lets-build-gpt-from-scratch',
    '/writing/2024/03/06/tokenizer-comparison': '/writing/tokenizer-comparison',
  },
});
