import type { OpenSourceTool } from '@/types'

export const TOOLS: OpenSourceTool[] = [
  {
    id: 't1',
    name: 'recoil-lite',
    description:
      'A tiny, type-safe client state library for React. Zero-config store atoms, selectors, and async loading — built for small to medium apps.',
    repoUrl: 'https://github.com/recoil-lite/recoil-lite',
    docsUrl: 'https://recoil-lite.dev',
    relatedSkillIds: ['s1', 's8'],
    install: 'npm install recoil-lite',
    license: 'MIT',
    stars: 12400,
    language: 'TypeScript',
  },
  {
    id: 't2',
    name: 'httpkittens',
    description:
      'Composable HTTP client for Node and the browser. Typed responses, retries, and request pipelines in 4KB.',
    repoUrl: 'https://github.com/httpkittens/httpkittens',
    docsUrl: 'https://httpkittens.dev',
    relatedSkillIds: ['s1', 's11'],
    install: 'npm install httpkittens',
    license: 'Apache-2.0',
    stars: 6820,
    language: 'TypeScript',
  },
  {
    id: 't3',
    name: 'tokens-cli',
    description:
      'Generate design token code (CSS variables, TS constants, Figma variables) from a single JSON source.',
    repoUrl: 'https://github.com/tokens-cli/tokens-cli',
    docsUrl: 'https://tokens-cli.dev',
    relatedSkillIds: ['s2', 's9'],
    install: 'npm install -g tokens-cli',
    license: 'MIT',
    stars: 4310,
    language: 'TypeScript',
  },
  {
    id: 't4',
    name: 'mlsketch',
    description:
      'Notebook-free ML experimentation toolkit. Track runs, compare metrics, and share results with a single file.',
    repoUrl: 'https://github.com/mlsketch/mlsketch',
    docsUrl: 'https://mlsketch.dev',
    relatedSkillIds: ['s3', 's4'],
    install: 'pip install mlsketch',
    license: 'BSD-3-Clause',
    stars: 9870,
    language: 'Python',
  },
  {
    id: 't5',
    name: 'guardrails',
    description:
      'Deterministic checks for LLM outputs: schema validation, policy filters, and regression test suites for prompts.',
    repoUrl: 'https://github.com/guardrails-ai/guardrails',
    docsUrl: 'https://guardrails.dev',
    relatedSkillIds: ['s4'],
    install: 'pip install guardrails-ai',
    license: 'MIT',
    stars: 15600,
    language: 'Python',
  },
  {
    id: 't6',
    name: 'arcadekit',
    description:
      'A minimal, framework-agnostic browser game engine. Game loop, sprites, physics, and input in under 30KB.',
    repoUrl: 'https://github.com/arcadekit/arcadekit',
    docsUrl: 'https://arcadekit.dev',
    relatedSkillIds: ['s6'],
    install: 'npm install arcadekit',
    license: 'MIT',
    stars: 3120,
    language: 'TypeScript',
  },
  {
    id: 't7',
    name: 'webvuln',
    description:
      'A deliberately vulnerable web app for practicing secure coding, with guided labs and an auto-grading harness.',
    repoUrl: 'https://github.com/webvuln/webvuln',
    relatedSkillIds: ['s7'],
    install: 'docker compose up',
    license: 'GPL-3.0',
    stars: 2240,
    language: 'TypeScript',
  },
  {
    id: 't8',
    name: 'shipcli',
    description:
      'One-command changelogs, version bumps, and release notes for small open source projects.',
    repoUrl: 'https://github.com/shipcli/shipcli',
    docsUrl: 'https://shipcli.dev',
    relatedSkillIds: ['s8'],
    install: 'npm install -g shipcli',
    license: 'MIT',
    stars: 1890,
    language: 'TypeScript',
  },
]

export function toolById(id: string): OpenSourceTool | undefined {
  return TOOLS.find((t) => t.id === id)
}
