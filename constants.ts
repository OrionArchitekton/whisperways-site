import { ProductData } from './types';

const GITHUB = 'https://github.com/OrionArchitekton/whisperways';
const VIDEO = 'https://youtu.be/pAYEz0GL6KQ';
const LIVE = 'https://whisperways.vercel.app';

/**
 * Single source of truth for the Whisperways microsite.
 *
 * All claims are GROUNDED in the real project repo (README.md, src/, tests/)
 * and verified-live surfaces as of 2026-07-24: a public MIT repo, a public
 * demo video, and a deployed app. Built for the HTCJ Aviation Futures
 * Innovation Challenge (Advanced Air Mobility track), July 2026. No placement,
 * win, or finalist status is claimed here (none announced).
 *
 * The route figures from the README (the LAX to Burbank example) are a
 * documented example scenario, not a freestanding benchmark; this copy keeps
 * them qualitative and never headlines a specific number.
 */
export const PRODUCT_DATA: ProductData = {
  name: 'Whisperways',
  tagline:
    'Noise-aware eVTOL flight corridors for Los Angeles: route by who hears you, not just how far you fly.',
  credibility:
    'Open source (MIT) · TypeScript · Next.js and MapLibre · 28 vitest tests over acoustics, routing, real-city acceptance, and AI-brief parsing · Built for the HTCJ Aviation Futures Innovation Challenge 2026.',
  canonical: 'https://www.danmercede.com/works/whisperways/',
  metaDescription:
    'Noise-aware flight corridor planning for advanced air mobility: pick two Los Angeles vertiports and see the direct route and the quiet route, how many people can hear an eVTOL overhead under each, plus an AI community impact brief grounded only in the engine numbers. MIT.',

  problem: {
    heading: 'The problem',
    body:
      'Community acceptance, and noise above all, is the gate on advanced air mobility. The corridor that gets approved is the one a neighborhood can live under, yet planners lack a fast, honest way to compare corridors by human noise cost and to show a community the tradeoff.',
  },

  whatItDoes: {
    heading: 'What Whisperways does',
    body:
      'Pick two Los Angeles vertiports and Whisperways returns two corridors, the direct route and the quiet route, and shows how many people can hear an eVTOL overhead under each. It runs a population-noise cost raster, real US Census population convolved with a published eVTOL audible-footprint kernel, through Dijkstra to trade flight meters against person-dB. Then Claude drafts a neighborhood-by-neighborhood community impact brief grounded only in the engine numbers, forbidden from inventing anything beyond them. The first-order acoustic model is honestly labeled a planning heuristic, not certification.',
  },

  cta: {
    primaryLabel: 'View on GitHub',
    primaryUrl: GITHUB,
    secondaryLabel: 'Watch the demo',
    secondaryUrl: VIDEO,
  },

  quickstart: {
    heading: 'Quickstart',
    intro:
      'Node with pnpm. The vitest suite runs with no API key; the app needs an ANTHROPIC_API_KEY only for the AI community impact brief.',
    blocks: [
      {
        title: 'Clone and install',
        command: [
          'git clone https://github.com/OrionArchitekton/whisperways',
          'cd whisperways',
          'pnpm install',
        ].join('\n'),
      },
      {
        title: 'Run the tests',
        note: '28 vitest tests, no API key required.',
        command: 'pnpm test',
      },
      {
        title: 'Run the app',
        note: 'Needs ANTHROPIC_API_KEY for the /api/brief route.',
        command: 'pnpm dev',
      },
      {
        title: 'Production build',
        command: 'pnpm build',
      },
    ],
  },

  // Operative surfaces verified against the repo README and package.json scripts.
  commands: [
    {
      name: 'pnpm dev',
      description:
        'The Next.js app: pick two Los Angeles vertiports on the map, compare the direct and quiet corridors by how many people can hear an eVTOL overhead, and generate the community impact brief.',
    },
    {
      name: 'pnpm test',
      description:
        '28 vitest tests across four files: the acoustics model, the population-noise router, real-city acceptance over Los Angeles, and AI-brief parsing.',
    },
    {
      name: 'pnpm build',
      description:
        'Production build of the Next.js App Router site (React 19, MapLibre GL, deployed on Vercel).',
    },
    {
      name: '/api/brief',
      description:
        'The brief route calls Claude with a schema-constrained prompt fed only the engine numbers, so the draft cannot invent any figure the routing and noise engine did not produce.',
    },
  ],

  demo: {
    heading: 'How it works',
    intro:
      'Pick two vertiports, get two corridors scored by human noise cost, then an AI brief that may only speak in the engine numbers.',
    lines: [
      { kind: 'comment', text: '# 1. Pick two Los Angeles vertiports' },
      { kind: 'output', text: 'Origin and destination set on the map', tone: 'muted' },
      { kind: 'output', text: '' },
      { kind: 'comment', text: '# 2. The engine returns two corridors' },
      { kind: 'output', text: 'Direct route: the fewest flight meters' },
      { kind: 'output', text: 'Quiet route: the fewest people who can hear you overhead', tone: 'ok' },
      { kind: 'output', text: '' },
      { kind: 'comment', text: '# 3. Every corridor is scored by human noise cost, not just distance' },
      { kind: 'output', text: 'US Census population convolved with a published eVTOL audible-footprint kernel', tone: 'muted' },
      { kind: 'output', text: 'Dijkstra trades flight meters against person-dB', tone: 'muted' },
      { kind: 'output', text: '' },
      { kind: 'comment', text: '# 4. Claude drafts the community impact brief' },
      { kind: 'output', text: 'Neighborhood-by-neighborhood, grounded only in the engine numbers', tone: 'ok' },
      { kind: 'output', text: '' },
      { kind: 'comment', text: '# 5. Honest by construction' },
      { kind: 'output', text: 'First-order acoustic model labeled a planning heuristic, not certification', tone: 'muted' },
    ],
  },

  differentiators: {
    heading: 'Why it is different',
    points: [
      {
        title: 'Routes by who hears you, not just distance',
        body:
          'Most routers minimize distance or time. Whisperways scores every corridor by human noise cost: a population-noise raster built from real US Census population and a published eVTOL audible-footprint kernel, so the quiet route is the one the fewest people can hear overhead.',
      },
      {
        title: 'The model never invents a number',
        body:
          'Claude drafts the community impact brief, but only from the engine numbers. The prompt is schema-constrained and fed the routing and noise results, forbidden from inventing anything the engine did not compute, so the brief stays defensible in front of a neighborhood council.',
      },
      {
        title: 'Honest about what it is',
        body:
          'The first-order acoustic model is labeled a planning heuristic, not certification. Whisperways exists to compare corridors and start a community conversation, not to replace formal acoustic analysis.',
      },
      {
        title: 'Grounded in real data, tested against a real city',
        body:
          'Population comes from the 2020 US Census, acoustics from a published eVTOL flyover campaign, and the whole pipeline is covered by 28 vitest tests including a real-city acceptance test over Los Angeles.',
      },
    ],
  },

  links: [
    { label: 'GitHub repository', url: GITHUB, primary: true },
    { label: 'Demo video', url: VIDEO, primary: true },
    { label: 'Try it live', url: LIVE, primary: true },
    { label: 'Dan Mercede', url: 'https://www.danmercede.com' },
  ],

  footerNote:
    'MIT licensed. Built by Dan Mercede for the HTCJ Aviation Futures Innovation Challenge (Advanced Air Mobility track), 2026.',
};
