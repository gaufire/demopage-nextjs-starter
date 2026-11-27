# DemoPage + Next.js App Router Starter

Minimal, production-ready example of putting a **live, read-only AI product demo with docs-cited Q&A** behind your existing **"Book a demo"** button in Next.js App Router — with zero `'use client'` wrappers, strict Content Security Policy (CSP) headers, and pre-wired Cursor / Claude Code MCP config.

- **Full Next.js & React Guide:** https://demopage.io/docs/nextjs
- **MCP Server Docs (`io.demopage/demopage`):** https://demopage.io/docs/mcp
- **Security & Write-Guard Reference:** https://demopage.io/security
- **Storylane vs Navattic vs DemoPage (2026):** https://demopage.io/compare/storylane-vs-navattic

## What's included

1. **`app/layout.tsx`** — loads `https://app.demopage.io/embed.js` once via `next/script` (`strategy="afterInteractive"`, `data-button="none"`).
2. **`app/page.tsx`** — wires your existing **Book a demo** `<a data-demopage-open>` Server Component with a clean hosted-URL fallback (`https://app.demopage.io/d/<slug>`).
3. **`next.config.ts`** — strict `Content-Security-Policy` allowing only `script-src` and `frame-src` for `https://app.demopage.io`.
4. **`.cursor/mcp.json`** — pre-configured with both the authenticated vendor MCP server (`https://app.demopage.io/mcp`) and the zero-auth public MCP server (`https://app.demopage.io/mcp/public`).

## Quick start

```bash
git clone https://github.com/gaufire/demopage-nextjs-starter.git
cd demopage-nextjs-starter
npm install
NEXT_PUBLIC_DEMOPAGE_SLUG=your-link npm run dev
```

Replace `your-link` with your DemoPage slug from **Demo settings → Embed on your site** (default `demopage` opens the live DemoPage showcase room).

## Staging write-guard verification checklist (before shipping to production)

Pair DemoPage's action and network guard with a dedicated staging/sandbox tenant containing synthetic data and a least-privilege viewer login, then verify these 5 checks:

1. **Payments & billing:** click a Pay, Upgrade, or Plan Change button and confirm the click is refused.
2. **Forms & writes:** submit a create, edit, or delete form and verify zero rows change in your staging database.
3. **API mutations:** trigger any GraphQL mutation, `DELETE`/`PUT`/`PATCH`, custom RPC endpoint, or WebSocket write your app uses — confirm mutations fail at the network guard (and enforce read-only role permissions for custom RPC/WebSocket paths).
4. **Docs-cited Q&A:** approve your documentation pages (`docs.yourdomain.com` / Help Center) in DemoPage and verify visitor answers cite those exact URLs.
5. **Escalation:** ask an unpublished pricing or roadmap question and confirm DemoPage routes it to your team instead of guessing.

## Connect Claude Code or Codex

```bash
# Authenticated vendor MCP server (map screens from your codebase + read CRM leads)
claude mcp add --transport http demopage https://app.demopage.io/mcp

# Zero-auth public MCP server (audit any SaaS site, compare demo tools, get framework embed code)
claude mcp add --transport http demopage-public https://app.demopage.io/mcp/public
```

## License

MIT

## Option B: Install `@demopage/embed` from npm (zero-dependency CLI + React/Next.js helpers)

```bash
# Zero-install CLI: detects Next.js App Router, Pages Router, or Vite and prints snippet + CSP
npx @demopage/embed init --demo your-link

# Write DemoPage's OAuth + zero-auth public MCP servers into .cursor/mcp.json
npx @demopage/embed mcp --write-cursor

# Or install typed components (DemoPageNextScript, DemoPageButton)
npm install @demopage/embed
```

