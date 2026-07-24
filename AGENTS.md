# AGENTS.md - whisperways-site

## Repo Role

`whisperways-site` is the Vite/React microsite for the `Whisperways` project
page at danmercede.com/works/whisperways/. It owns presentation, metadata,
static assets, and cache config for the site surface.

## Boundaries

- Owns site copy, layout, Open Graph metadata, Vercel config, and static assets.
- Does not own the Whisperways TypeScript implementation, tests, routing and
  acoustics models, or the AI brief route (github.com/OrionArchitekton/whisperways).
- Keep product claims grounded in the source project README, its tests, and
  verified behavior. The source README route figures (the LAX to Burbank
  example) are a documented example, not a benchmark; keep them qualitative.
  No placement, win, or finalist status has been announced; never state one.

## Authority Order

1. `/home/orion/src/orion-estate/platform/orion-estate-audit/AGENTS.md`
2. Source project: the `whisperways` repo README.md and docs/
3. This repo's `README.md`, `constants.ts`, `index.html`, and `vercel.json`
4. Vite build output and package scripts

## Validation

```bash
npm install
npm run build
```

For docs-only changes, run `git diff --check` at minimum.
