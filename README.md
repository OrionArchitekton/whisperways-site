# whisperways-site

Vite/React microsite for the `Whisperways` project page at
`https://www.danmercede.com/works/whisperways/`.

## Role

This repo owns the marketing/presentation surface for `Whisperways`
(noise-aware eVTOL flight corridor planning for Los Angeles, built for the HTCJ
Aviation Futures Innovation Challenge, Advanced Air Mobility track): layout,
copy, metadata, static assets, and Vercel routing/cache config. The source
project owns the TypeScript engine, tests, routing and acoustics models, the
Next.js app, and the AI brief route.

## Source Of Truth

- Product repo: github.com/OrionArchitekton/whisperways
- Site copy: `constants.ts`
- Metadata: `index.html`
- Routing/cache: `vercel.json`

## Local Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Boundaries

Keep claims grounded in the source project README, its tests, and verified
behavior. The route figures in the source README (the LAX to Burbank example)
are a documented example scenario, not a freestanding benchmark; keep them
qualitative here. No placement, win, or finalist status has been announced;
never state one. Do not change the Whisperways engine from this repo.
