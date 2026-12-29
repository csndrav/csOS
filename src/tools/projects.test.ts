import { expect, test } from 'vitest';
import {
  featuredProjects,
  filterProjectsByPillar,
  HERO_FEATURED_LIMIT,
  heroProjects,
  otherProjects,
  projects,
  readmeUrl,
  repoUrl,
  searchProjects,
  zipUrl,
} from './projects';
import {
  isRunnable,
  itemsForFolder,
  runnableById,
  runnables,
  workspaceFolders,
} from './tools';

const names = (q: string) => searchProjects(projects, q).map((p) => p.name);

test('search matches name, tagline, domain, or highlights, ignoring case', () => {
  expect(names('key')).toEqual(['LocalKey']);
  expect(names('PASSWORD')).toEqual(['LocalKey']);
  expect(names('security')).toEqual(['LocalKey']);
  expect(names('mind map')).toEqual(['IdeaVault']);
});

test('search with no match is empty', () => expect(names('xyz')).toEqual([]));

test('blank search lists every project', () => expect(names('  ')).toEqual(projects.map((p) => p.name)));

test('featuredProjects curates LocalKey and IdeaVault, leaving Vertex in otherProjects', () => {
  expect(featuredProjects.map((p) => p.id)).toEqual(['localkey', 'ideavault']);
  expect(otherProjects.map((p) => p.id)).toEqual(['vertex']);
});

test('heroProjects caps featured hero slots and maps each pillar to its tool', () => {
  expect(heroProjects.length).toBeLessThanOrEqual(HERO_FEATURED_LIMIT);
  expect(heroProjects.map((p) => [p.pillar, p.id])).toEqual([
    ['focus', 'localkey'],
    ['system', 'ideavault'],
    ['math', 'vertex'],
  ]);
  expect(filterProjectsByPillar(projects, 'all')).toHaveLength(projects.length);
  expect(filterProjectsByPillar(projects, 'focus').map((p) => p.id)).toEqual(['localkey']);
  expect(filterProjectsByPillar(projects, 'system').map((p) => p.id)).toEqual(['ideavault']);
  expect(filterProjectsByPillar(projects, 'math').map((p) => p.id)).toEqual(['vertex']);
});

test('every project provides complete editorial metadata and two highlights', () => {
  for (const p of projects) {
    expect(p.year).toMatch(/^\d{4}$/);
    expect(p.domain.length).toBeGreaterThan(0);
    expect(p.outcomeTitle.length).toBeGreaterThan(10);
    expect(p.summary.length).toBeGreaterThan(20);
    expect(p.architectureNote.length).toBeGreaterThan(20);
    expect(p.highlights).toHaveLength(2);
  }
});

test('LocalKey links point at its repo on main', () => {
  const lk = projects.find((p) => p.id === 'localkey')!;
  expect(readmeUrl(lk)).toBe('https://raw.githubusercontent.com/csndrav/localkey/main/README.md');
  expect(zipUrl(lk)).toBe('https://github.com/csndrav/localkey/archive/refs/heads/main.zip');
  expect(repoUrl(lk)).toBe('https://github.com/csndrav/localkey');
});

test('search finds Vertex by name or domain', () => {
  expect(names('vertex')).toEqual(['Vertex']);
  expect(names('pricing')).toEqual(['Vertex']);
});

test('Vertex links point at its repo on main, with no separate web demo', () => {
  const v = projects.find((p) => p.id === 'vertex')!;
  expect(readmeUrl(v)).toBe('https://raw.githubusercontent.com/csndrav/vertex/main/README.md');
  expect(zipUrl(v)).toBe('https://github.com/csndrav/vertex/archive/refs/heads/main.zip');
  expect(v.demoUrl).toBeNull();
  expect(v.install.unix).toContain('npm run dev');
  expect(v.install.windows).toContain('npm run dev');
});

test('IdeaVault is listed, points at its repo, and installs without dependencies', () => {
  const iv = projects.find((p) => p.id === 'ideavault')!;
  expect(iv).toBeDefined();
  expect(names('markdown')).toContain('IdeaVault');
  expect(readmeUrl(iv)).toBe('https://raw.githubusercontent.com/csndrav/ideavault/main/README.md');
  expect(iv.demoUrl).toBeNull();
  expect(iv.install.windows).toContain('python idea.py add');
  expect(iv.install.unix).toContain('python3 idea.py add');
});

test('projects that are also Tools can run here', () => {
  expect(isRunnable('localkey')).toBe(true);
  expect(isRunnable('ideavault')).toBe(true);
  expect(isRunnable('vertex')).toBe(true);
  expect(isRunnable('calculator')).toBe(false);
  expect(isRunnable('nope')).toBe(false);
  for (const p of projects) expect(isRunnable(p.id)).toBe(true);
});

test('workspaceFolders and itemsForFolder separate 2 Python tools from Model Tools Vertex', () => {
  expect(workspaceFolders).toEqual({
    projects: 'Projects',
    tools: 'Python Tools',
    models: 'Model Tools',
  });
  const ids = runnables.map((r) => r.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(itemsForFolder('tools').map((r) => r.id)).toEqual(['localkey', 'ideavault']);
  expect(itemsForFolder('models').map((r) => r.id)).toEqual(['vertex']);
  expect(runnableById('vertex')).toEqual({
    id: 'vertex',
    name: 'Vertex',
    version: 'Vector 0.1.0',
    tagline: 'Explore ticket prices and overbooking risk.',
    folder: 'models',
    size: { w: 960, h: 700 },
  });
});

test('each tool and catalog project carries its official named version', () => {
  expect(runnables.map((r) => [r.id, r.version])).toEqual([
    ['localkey', 'Chipper 1.1'],
    ['ideavault', 'Neuron 1.5'],
    ['vertex', 'Vector 0.1.0'],
  ]);
  expect(projects.map((p) => [p.id, p.version])).toEqual([
    ['localkey', 'Chipper 1.1'],
    ['ideavault', 'Neuron 1.5'],
    ['vertex', 'Vector 0.1.0'],
  ]);
});
