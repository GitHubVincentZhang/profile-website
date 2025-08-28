# Profile Website (Student Version)

Simple, frontend-only site for a student portfolio. No backend required.

## Local development
- `cd frontend`
- `npm install`
- `npm run dev -- --port 4201`

## Build
- `cd frontend && npm run build` (outputs to `frontend/dist`)

## Deploy (Vercel)
1. Import repo in Vercel → set Root Directory to `frontend`
2. Build Command: `npm run build`
3. Output Directory: `dist`
4. Deploy → get a `*.vercel.app` URL

Optional: Add a domain later in Vercel → Settings → Domains.
