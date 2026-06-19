# vanira-starter-web

Minimal **Vite + React** app with [`@vanira/sdk`](https://www.npmjs.com/package/@vanira/sdk) — drop in `VaniraCallBox` and start a voice call in minutes.

## Prerequisites

- Node.js 18+
- A Vanira agent ID and publishable key (`pk_live_*`) from [vanira.io](https://vanira.io) → **API Keys**

## Quick start

```bash
git clone https://github.com/VaniraAI/vanira-starter-web.git
cd vanira-starter-web
npm install
cp .env.example .env
```

Edit `.env`:

```env
VITE_VANIRA_AGENT_ID=your-agent-id
VITE_VANIRA_PK_KEY=pk_live_your_publishable_key
```

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and tap the voice pill.

## What's included

| File | Purpose |
|------|---------|
| `src/App.tsx` | `VaniraCallBox` with `agentId` + `apiKey` from env |
| `src/main.tsx` | React Router (for `onNavigate` / SPA preset tools) |
| `.env.example` | Env var template |

## SPA navigation preset

If your agent uses the `vanira_navigate` preset, `onNavigate` is wired to React Router. For same-origin paths, add a listener on your site or rely on this handler.

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/VaniraAI/vanira-starter-web&project-name=vanira-voice-app)

Set `VITE_VANIRA_AGENT_ID` and `VITE_VANIRA_PK_KEY` in the Vercel project environment variables.

## Docs & community

- [Web SDK docs](https://vanira.io/docs#sdk-install)
- [Template agents](https://vanira.io/templates)
- [Discord](https://discord.gg/GB3yJMvf)
- [VaniraAI on GitHub](https://github.com/VaniraAI)
