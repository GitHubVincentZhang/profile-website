# Profile Website - Deploy Guide

## Deploy frontend to Vercel (no custom domain required)

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. In Vercel, click "New Project" → "Import" and select this repo.
3. Settings:
   - Project Root: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy. You’ll get a `*.vercel.app` URL.

The repository also includes a `vercel.json` at the root which tells Vercel to build the `frontend` folder and publish `frontend/dist`.

## Optional: Custom domain (later)
- In Vercel → Project → Settings → Domains → Add domain
- Follow the DNS instructions (usually a CNAME for `www`).

## Local development
- Frontend dev server: `cd frontend && npm install && npm run dev -- --port 4201`
