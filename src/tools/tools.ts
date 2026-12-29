export const workspaceFolders = {
  projects: 'Projects',
  tools: 'Python Tools',
  models: 'Model Tools',
} as const;
export type WorkspaceFolder = keyof typeof workspaceFolders;
export type RunnableFolder = Exclude<WorkspaceFolder, 'projects'>;

export interface Runnable {
  id: 'localkey' | 'calculator' | 'ideavault' | 'vertex';
  name: string;
  version: string;
  tagline: string;
  folder: RunnableFolder;
  size: { w: number; h: number };
}

export const runnables: readonly Runnable[] = [
  {
    id: 'localkey',
    name: 'LocalKey',
    version: 'Chipper 1.1',
    tagline: 'Generate passwords and passphrases with exact entropy.',
    folder: 'tools',
    size: { w: 480, h: 720 },
  },
  {
    id: 'calculator',
    name: 'Calculator',
    version: 'Sigma 0.1.0',
    tagline: 'A scientific calculator, worked out in Python.',
    folder: 'tools',
    size: { w: 420, h: 680 },
  },
  {
    id: 'ideavault',
    name: 'IdeaVault',
    version: 'Neuron 1.5',
    tagline: 'Catch an idea, keep it as markdown.',
    folder: 'tools',
    size: { w: 460, h: 680 },
  },
  {
    id: 'vertex',
    name: 'Vertex',
    version: 'Vector 0.1.0',
    tagline: 'Explore ticket prices and overbooking risk.',
    folder: 'models',
    size: { w: 960, h: 700 },
  },
];

export const runnableById = (id: Runnable['id']) => runnables.find((r) => r.id === id)!;

export const itemsForFolder = (kind: RunnableFolder): readonly Runnable[] => runnables.filter((r) => r.folder === kind);

export const isRunnable = (id: string): id is Runnable['id'] => runnables.some((r) => r.id === id);
