# CV Analysis Tool

An AI-powered resume analysis and tailoring tool. Upload your resume and get a scored, detailed breakdown across five dimensions — content, format, sections, skills, and style — with specific improvement tips. You can also generate a version of your resume tailored to any job description, and download it as a PDF.

Built with **Next.js 15** + **FastAPI**, powered by **Anthropic Claude**.

## Features

- Resume scoring across five categories (0–100) with per-subcategory feedback and FAQs
- Three analysis modes: **General**, **Technical**, **Executive**
- Supported output languages: **English**, **French**, **Italian**
- AI-powered tailored CV generator — rewrites your resume for a target job description
- PDF export of the tailored resume
- Light / dark mode

## How it works

The Next.js frontend talks to a local Python/FastAPI backend. The backend extracts text from uploaded files and sends it to the Anthropic Claude API. The frontend also calls Claude directly for the CV generation feature (no backend hop needed for that route).

```
Browser → Next.js (port 3000)
           ├─ /api/analyze-cv        → FastAPI backend (port 8000) → Claude API
           ├─ /api/generate-tailored-cv              → Claude API (direct)
           └─ /api/generate-cv-page  → /api/generate-tailored-cv → pdf-lib
```

## Prerequisites

- **Node.js** 18+ and **npm**
- **Python** 3.10+
- An **Anthropic API key** — create one at [console.anthropic.com](https://console.anthropic.com)

## Environment variables

This project needs environment variables in two places:

### Backend — `backend/.env`

Create a `.env` file inside the `backend/` directory:

```bash
cp .env.example backend/.env
```

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | **Yes** | Your Anthropic API key. Used to call Claude for CV analysis. |

### Frontend — `frontend/.env.local`

Create a `.env.local` file inside the `frontend/` directory:

```bash
cp .env.example frontend/.env.local
```

| Variable | Required | Default | Description |
|---|---|---|---|
| `ANTHROPIC_API_KEY` | **Yes** | — | Your Anthropic API key. Used by the `/api/generate-tailored-cv` route to call Claude directly. |
| `BACKEND_URL` | No | `http://127.0.0.1:8000` | URL of the running Python backend. Used by the `/api/analyze-cv` and `/api/health` routes. Change this if you run the backend on a different host or port. |

> Both files take the same key. The simplest approach is to copy `.env.example` to both locations and fill in your key once.

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/your-username/cv-analysis-tool.git
cd cv-analysis-tool
```

### 2. Configure environment variables

```bash
# Backend
cp .env.example backend/.env
# → Open backend/.env and set ANTHROPIC_API_KEY

# Frontend
cp .env.example frontend/.env.local
# → Open frontend/.env.local and set ANTHROPIC_API_KEY
#   (BACKEND_URL defaults to http://127.0.0.1:8000 — no change needed for local dev)
```

### 3. Install and start the backend

```bash
cd backend
python -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The API starts on `http://127.0.0.1:8000`. Quick sanity check:

```bash
curl http://127.0.0.1:8000/health
# Expected: {"status":"healthy","api_key_configured":true}
```

### 4. Install and start the frontend

In a **separate terminal**:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
cv-analysis-tool/
├── backend/
│   ├── app.py               # FastAPI app — endpoints, file text extraction
│   ├── analyze_cv.py        # Calls Claude API, parses scored response
│   ├── prompt_template.py   # Prompt templates (JSON output schema sent to Claude)
│   ├── generate_cv.py       # Calls Claude API for CV rewriting
│   ├── cv_generator.py      # Prompt templates for CV generation
│   ├── requirements.txt
│   └── .env                 # Not committed — see .env.example
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx                    # Landing page
│   │   │   ├── analyze/page.tsx            # Resume analysis UI
│   │   │   ├── generate-cv/page.tsx        # CV tailoring UI
│   │   │   └── api/
│   │   │       ├── analyze-cv/route.ts        # Proxy to Python backend
│   │   │       ├── generate-tailored-cv/route.ts  # Calls Claude directly
│   │   │       ├── generate-cv-page/route.ts  # Generates PDF with pdf-lib
│   │   │       └── health/route.ts            # Health-check proxy
│   │   └── components/
│   └── .env.local               # Not committed — see .env.example
├── .env.example             # Template for both .env files above
├── .gitignore
└── LICENSE
```

## Usage

### Analyze a resume

1. Go to `/analyze`
2. Upload a PDF, DOCX, or TXT file (drag & drop or click)
3. Pick an analysis type and a language
4. Click **Analyze Resume** and wait ~15–30 s
5. **Summary** tab — high-level scores per section
6. **Detailed** tab — per-subcategory score, explanation, improvement list, and FAQs

### Generate a tailored CV

1. Go to `/generate-cv`
2. Upload your existing resume
3. Enter the target job title and paste the job description
4. Click **Generate Tailored CV** — Claude rewrites your resume for that role
5. Download the result as a formatted PDF

## Contributing

Pull requests are welcome. For larger changes please open an issue first.

1. Fork the repo
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit: `git commit -m 'Add my feature'`
4. Push: `git push origin feature/my-feature`
5. Open a pull request

## License

MIT — see [LICENSE](./LICENSE).

---

*Co-authored with [Claude](https://claude.ai) (Anthropic) — AI pair programmer.*
