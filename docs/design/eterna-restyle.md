# Eterna-aligned design system

Dala dári follows the ETERNA hero (`cursor/eterna-homepage-v1` of `eterna-tech-site`): near-black ink ground, forest/sage accents, warm ivory type, hairline borders, square corners, restrained motion.

## Tokens (`app/globals.css`)

- Palette: `ink-*`, `forest-*`, `sage-*`, `ivory-*` identical to ETERNA. `brass-400` is reserved for status and safety notices (the disclaimer banner), as in ETERNA's stage badges.
- shadcn semantic tokens (`--background`, `--primary`, `--border`, …) are mapped onto that palette, so every existing `ui/*` component picks it up. `--radius` is `0.125rem`.
- Type: Newsreader (`font-serif`, headings and prose leads), Geist (`font-sans`, body), Geist Mono (`font-mono`, labels). Noto Sans SC stays as a fallback for Chinese plant names.
- Utilities: `serif-display`, `mono-label`, `hairline`, `guides`, `.intro`, `Reveal`. ETERNA calls the first two `text-display` / `text-label`; they are renamed here because the shadcn `cn` helper treats `text-*` classes as conflicting and silently drops them.
- Motion: CSS-only hero intro, scroll reveal that is disabled without JS or with `prefers-reduced-motion`, slow rotating globe ring.

## Components

- `components/site/*`: header (sticky, mobile menu), footer, container, section header, page shell, reveal, logo, disclaimer.
- `components/visuals/globe.tsx`: decorative orthographic graticule centred on Central Asia, adapted from ETERNA's hero globe. Server-rendered SVG, `aria-hidden`.

## Serving under `eternalabs.tech/dala-dari` (not implemented)

All internal navigation uses `next/link` / `next/navigation` with root-relative paths, which Next prefixes automatically once `basePath` is set. Verified by temporarily setting `basePath: "/dala-dari"`: pages, assets, fonts and links all resolve. To go live:

1. `next.config.ts`: add `basePath: "/dala-dari"` (and `assetPrefix` only if assets are served from another origin).
2. `app/consult/consult-form.tsx`: `fetch("/api/consult")` is the one hard-coded absolute path and returns 404 under a basePath. Prefix it (for example with `process.env.NEXT_PUBLIC_BASE_PATH`).
3. Eterna side: rewrite `/dala-dari` and `/dala-dari/:path*` to this deployment. Because `basePath` already prefixes `/_next/*` assets, no separate `/_next` rewrite is needed.
4. Optional: set `metadataBase` in `app/layout.tsx` and `NEXT_PUBLIC_PARENT_URL` (defaults to `https://eternalabs.tech`) for the footer link back to ETERNA.
