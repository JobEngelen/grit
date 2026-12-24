<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Package manager

- NEVER use npm, npx, yarn or pnpm in this project. Use bun.
- Install: `bun install`. Add a package: `bun add <name>`. Remove: `bun remove <name>`.
- Scripts: `bun run dev`, `bun run build`, `bun run lint`. One-off binaries: `bunx <name>` instead of `npx <name>`.
- The lockfile is `bun.lock`. Do not create or commit `package-lock.json`.

## Writing rules

- NEVER use em dashes (the long dash character) anywhere: site copy, code, comments, commit messages, or chat replies. Use a full stop, comma, colon, or the word "and" instead.
- Site copy for Engelen Stonemasonry & Aquascapes must be neutral, plain, and minimal. No cheesy, salesy, or flowery language. Short declarative sentences.
