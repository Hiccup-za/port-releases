export const links = {
  repo: 'https://github.com/Hiccup-za/port-releases',
  releases: 'https://github.com/Hiccup-za/port-releases/releases',
  latest: 'https://github.com/Hiccup-za/port-releases/releases/latest',
  x: 'https://x.com/chriszeuch',
}

export const version = 'v0.1.0'

export type Kind = 'project' | 'agent' | 'service' | 'app' | 'other' | 'system'
export type Glyph = 'code' | 'spark' | 'db' | 'box' | 'gear' | 'app' | 'braces'

export interface Row {
  port: number
  kind: Kind
  glyph: Glyph
  title: string
  detail: string
  /** Open to the network: shows a globe beside the title. */
  network?: boolean
}

const branch = '⎇'

/** The popover in the hero: one believable afternoon of work. */
export const popoverSections: { title: string; rows: Row[] }[] = [
  {
    title: 'PROJECTS',
    rows: [
      { port: 3000, kind: 'project', glyph: 'code', title: 'storefront', detail: `Next.js · ${branch} main` },
      { port: 5173, kind: 'project', glyph: 'code', title: 'dashboard', detail: `Vite · ${branch} main` },
      { port: 6006, kind: 'project', glyph: 'code', title: 'design-system', detail: `Storybook · packages/ui · ${branch} feature/sea-theme` },
    ],
  },
  { title: 'AGENTS', rows: [{ port: 57566, kind: 'agent', glyph: 'spark', title: 'port', detail: `Codex · ${branch} main` }] },
  {
    title: 'SERVICES',
    rows: [
      { port: 5432, kind: 'service', glyph: 'db', title: 'PostgreSQL', detail: 'Homebrew · postgresql@17' },
      { port: 6379, kind: 'service', glyph: 'box', title: 'storefront', detail: 'Docker · redis · redis:7-alpine', network: true },
    ],
  },
  { title: 'APPS', rows: [{ port: 7265, kind: 'app', glyph: 'app', title: 'Raycast', detail: 'Raycast Backend' }] },
  { title: 'MACOS', rows: [{ port: 5000, kind: 'system', glyph: 'gear', title: 'AirPlay Receiver', detail: 'ControlCenter', network: true }] },
]

/** Port's sections, in the app's order. */
export const groups: { name: string; description: string; rows: Row[] }[] = [
  {
    name: 'Projects',
    description: 'Dev servers, named after their repo with the framework and branch. The menu bar counts these.',
    rows: [
      { port: 3000, kind: 'project', glyph: 'code', title: 'storefront', detail: `Next.js · ${branch} main` },
      { port: 6006, kind: 'project', glyph: 'code', title: 'design-system', detail: `Storybook · ${branch} redesign` },
    ],
  },
  {
    name: 'Agents',
    description: "Coding agents like Claude Code, named after the repo they're working in.",
    rows: [
      { port: 57566, kind: 'agent', glyph: 'spark', title: 'port', detail: `Claude Code · ${branch} main` },
      { port: 61904, kind: 'agent', glyph: 'spark', title: 'api', detail: `Codex · ${branch} fix/auth-timeout` },
    ],
  },
  {
    name: 'Services',
    description: 'Databases and servers by name, and container ports by their Compose project.',
    rows: [
      { port: 5432, kind: 'service', glyph: 'db', title: 'PostgreSQL', detail: 'Homebrew · postgresql@17' },
      { port: 6379, kind: 'service', glyph: 'box', title: 'storefront', detail: 'Docker · redis · redis:7' },
    ],
  },
  {
    name: 'Apps',
    description: "Ports opened by a Mac app or one of its helpers, under the app's name.",
    rows: [{ port: 7265, kind: 'app', glyph: 'app', title: 'Raycast', detail: 'Raycast Backend' }],
  },
  {
    name: 'Other',
    description: "Anything left over, named after its runtime and the script it's running.",
    rows: [{ port: 4000, kind: 'other', glyph: 'braces', title: 'Node.js', detail: 'server.js' }],
  },
  {
    name: 'macOS',
    description: "The system's own listeners, under the names System Settings uses.",
    rows: [{ port: 5000, kind: 'system', glyph: 'gear', title: 'AirPlay Receiver', detail: 'ControlCenter' }],
  },
]
