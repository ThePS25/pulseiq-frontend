# PulseIQ Frontend

Website Intelligence Platform — React 19 + Vite + Tailwind CSS

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API URL (e.g. `http://localhost:5000`) |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth client ID |

## Scripts

- `npm run dev` — Start dev server on port 5173
- `npm run build` — Production build
- `npm run preview` — Preview production build

## Deployment (Vercel)

1. Connect repository to Vercel
2. Set root directory to `pulseiq-frontend`
3. Add environment variables
4. Deploy — `vercel.json` handles SPA routing
