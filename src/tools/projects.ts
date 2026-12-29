export type ProjectId = 'localkey' | 'ideavault' | 'vertex';
export type PillarId = 'focus' | 'system' | 'math';

export const PILLARS: readonly { id: PillarId; label: string }[] = [
  { id: 'focus', label: 'Focus' },
  { id: 'system', label: 'System' },
  { id: 'math', label: 'Math' },
];

export const HERO_FEATURED_LIMIT = 4;

export interface Project {
  id: ProjectId;
  name: string;
  pillar: PillarId;
  featuredInHero: boolean;
  tagline: string;
  year: string;
  domain: string;
  featured?: boolean;
  outcomeTitle: string;
  summary: string;
  highlights: readonly [string, string];
  architectureNote: string;
  previewImage: string | null;
  repo: string;
  branch: string;
  version: string;
  language: string;
  format: string;
  demoUrl: string | null;
  install: { windows: string; unix: string };
}

export const projects: readonly Project[] = [
  {
    id: 'localkey',
    name: 'LocalKey',
    pillar: 'focus',
    featuredInHero: true,
    tagline: 'Password generator that refuses weak passwords.',
    year: '2026',
    domain: 'Security Utility',
    featured: true,
    outcomeTitle: 'Strong passwords and EFF passphrases planned offline in a Web Worker.',
    summary:
      'Browser password tools often rely on shallow regex checks or external APIs. LocalKey runs Chipper 1.1 locally via Pyodide, counting valid constrained passwords exactly with integer DP and sampling uniformly before issuing a secret on demand.',
    highlights: ['Per-class quotas & exact DP', 'Random + EFF passphrases'],
    architectureNote:
      'The Chipper 1.1 Python core (with exact constraint counting and uniform rank sampling) and EFF wordlist are bundled into a dedicated Web Worker. Edits preview non-secret entropy diagnostics; secrets are issued only when you click Generate.',
    previewImage: null,
    repo: 'csndrav/localkey',
    branch: 'main',
    version: 'Chipper 1.1',
    language: 'Python 3.10+',
    format: 'CLI + Web Tool',
    demoUrl: 'https://csndrav.github.io/localkey/',
    install: {
      windows: [
        'git clone https://github.com/csndrav/localkey.git',
        'cd localkey',
        'python -m venv .venv',
        '.venv\\Scripts\\Activate.ps1',
        'pip install -e .',
      ].join('\n'),
      unix: [
        'git clone https://github.com/csndrav/localkey.git',
        'cd localkey',
        'python3 -m venv .venv',
        'source .venv/bin/activate',
        'pip install -e .',
      ].join('\n'),
    },
  },
  {
    id: 'ideavault',
    name: 'IdeaVault',
    pillar: 'system',
    featuredInHero: true,
    tagline: 'Capture ideas fast, turn them into markdown notes.',
    year: '2026',
    domain: 'Note & Thinking Tool',
    featured: true,
    outcomeTitle: 'Turn raw fragments into structured markdown notes and mind maps.',
    summary:
      'Quick thoughts usually get buried in messy scratchpads or heavy note suites. IdeaVault accepts typed ideas or optional browser dictation, saves drafts locally, then converts tagged notes into clean markdown and branchable mind maps on demand.',
    highlights: ['Local-first capture', 'Markdown + mind map'],
    architectureNote:
      'Conversions persist to vault storage before clearing the inbox so partial failures never lose an idea; Python parsing, rendering, and .md imports run off the main thread.',
    previewImage: null,
    repo: 'csndrav/ideavault',
    branch: 'main',
    version: 'Neuron 1.5',
    language: 'Python 3.9+',
    format: 'CLI + Web Tool',
    demoUrl: null,
    install: {
      windows: ['git clone https://github.com/csndrav/ideavault.git', 'cd ideavault', 'python idea.py add "first idea #test"'].join('\n'),
      unix: ['git clone https://github.com/csndrav/ideavault.git', 'cd ideavault', 'python3 idea.py add "first idea #test"'].join('\n'),
    },
  },
  {
    id: 'vertex',
    name: 'Vertex',
    pillar: 'math',
    featuredInHero: true,
    tagline: 'Dynamic pricing and stochastic overbooking capacity simulator.',
    year: '2026',
    domain: 'Pricing & Risk',
    outcomeTitle: 'Explore ticket pricing and quadratic overbooking risk under uncertain demand.',
    summary:
      'Models ticket revenue against quadratic overflow penalties under uncertain passenger show-up rates. Searches feasible (price, quota) pairs that keep bump probability under a 5% risk cap.',
    highlights: ['5% overflow risk cap', 'Direct binomial + Monte Carlo'],
    architectureNote:
      'Evaluates direct binomial distributions alongside chunked Monte Carlo cross-checks in TypeScript so price curves and risk frontiers stay responsive offline.',
    previewImage: null,
    repo: 'csndrav/vertex',
    branch: 'main',
    version: 'Vector 0.1.0',
    language: 'TypeScript',
    format: 'Web Simulation',
    demoUrl: null,
    install: {
      windows: [
        'git clone https://github.com/csndrav/vertex.git',
        'cd vertex',
        'npm install',
        'npm run dev',
      ].join('\n'),
      unix: [
        'git clone https://github.com/csndrav/vertex.git',
        'cd vertex',
        'npm install',
        'npm run dev',
      ].join('\n'),
    },
  },
];

export const featuredProjects: readonly Project[] = projects.filter((p) => p.featured);
export const otherProjects: readonly Project[] = projects.filter((p) => !p.featured);
export const heroProjects: readonly Project[] = projects.filter((p) => p.featuredInHero).slice(0, HERO_FEATURED_LIMIT);

export function filterProjectsByPillar(list: readonly Project[], pillar: PillarId | 'all'): Project[] {
  if (pillar === 'all') return [...list];
  return list.filter((p) => p.pillar === pillar);
}

export function searchProjects(list: readonly Project[], q: string): Project[] {
  const t = q.trim().toLowerCase();
  if (!t) return [...list];
  return list.filter((p) => `${p.name} ${p.tagline} ${p.domain} ${p.pillar} ${p.highlights.join(' ')}`.toLowerCase().includes(t));
}

export const repoUrl = (p: Project) => `https://github.com/${p.repo}`;
export const zipUrl = (p: Project) => `https://github.com/${p.repo}/archive/refs/heads/${p.branch}.zip`;
export const readmeUrl = (p: Project) => `https://raw.githubusercontent.com/${p.repo}/${p.branch}/README.md`;
