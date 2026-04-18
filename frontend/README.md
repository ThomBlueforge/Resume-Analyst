# CV Analysis Tool — Frontend

This is the Next.js frontend for the CV Analysis Tool.

For the full documentation — setup, environment variables, project structure, and usage — see the **[root README](../README.md)**.

## Frontend-specific commands

```bash
# Development server (with Turbopack)
npm run dev

# Production build
npm run build
npm run start

# Lint
npm run lint
```

## Environment variables (`frontend/.env.local`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `ANTHROPIC_API_KEY` | **Yes** | — | Your Anthropic API key. Used by `/api/generate-tailored-cv` to call Claude directly. |
| `BACKEND_URL` | No | `http://127.0.0.1:8000` | URL of the running Python backend. Used by `/api/analyze-cv` and `/api/health`. |

Create the file:

```bash
# From the repo root
cp .env.example frontend/.env.local
# Then open frontend/.env.local and set ANTHROPIC_API_KEY
```
