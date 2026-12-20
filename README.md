# adamalilou.com

Static personal site: a high-level showcase of projects and short write-ups (not a CV). Built with [Astro](https://astro.build),
which ships zero JavaScript by default. The only JS is a ~2 KB hover-prefetch script and the
interactive figures on the posts that use them.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Visual feedback with Agentation (dev only)

`npm run dev` adds the [Agentation](https://www.agentation.com) toolbar (bottom-right). Click it,
click any element, type a note, and the note goes to Claude Code with the element's selector and
position. It is injected by a small integration in `astro.config.mjs` (`dev/agentation.mjs`), so
`npm run build` output has no React and no toolbar.

`.mcp.json` registers the `agentation` MCP server for Claude Code in this folder. Open Claude Code
here, approve the server when asked, then ask it to "check pending Agentation feedback". Without the
server running you can still use the toolbar's copy button and paste the notes into a chat.
If something is off, run `npx agentation-mcp doctor`.

## Where things live

- `src/data/profile.ts` — name, role and public links. Keep contact details and CV specifics out of this public repo.
- `src/data/projects.ts` — the projects list; `featured: true` puts one on the home page.
- `src/content/writing/*.mdx` — posts. Add `draft: true` to hide one from the build.
- `src/components/` — interactive figures (`GlideDemo`, `MessageReplay`) and static ones (`ReserveFigure`).
- `src/styles/global.css` — tokens, layout, Retro-derived animations.

## Animations

Taken from the Retro dashboard: fade-up entrances, the 0.98→1 "expand" scale, and the barberpole
stripe. Page-to-page transitions use CSS cross-document View Transitions (no JS). Everything is
disabled under `prefers-reduced-motion`.

## Deploy (recommended: Cloudflare, free plan)

1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → connect the repo.
   Build command `npm run build`, output directory `dist`.
3. Add `adamalilou.com` as a custom domain. Cloudflare will ask you to change the domain's
   nameservers at GoDaddy (the domain can stay registered with GoDaddy).

`dist/` is plain HTML, so it also works on GoDaddy: upload the contents of `dist/` to `public_html`.
