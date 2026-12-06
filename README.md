# RKV Consulting website

Next.js site for RKV Consulting: AI agents for real estate investors and investment firms.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Content (departments, agents, FAQ, contact placeholders) lives in `app/data.ts`.

## Deploy

Hosted on Vercel (project `rkv-website`, team kd-brand-hq). Every push to `main` deploys to production.

The marketing site itself needs no environment variables. The `/free-guide` sign-up does.

## Free guide (`/free-guide`)

`/free-guide` is an unlisted opt-in page (`noindex`, `nofollow`). It collects a name, email, optional company, and optional mobile number, plus a required unchecked consent checkbox, and posts them to `/api/optin`.

`/api/optin` forwards that record to the server environment variable `OPTIN_WEBHOOK_URL`. The variable must not use the `NEXT_PUBLIC_` prefix, so the webhook URL stays off the client. If it is unset, the route returns 503 and stores nothing, and the form says sign-up is not open. The route does not send email or SMS itself. Whatever receives the webhook has to deliver the guide.

Set `OPTIN_WEBHOOK_URL` in the Vercel project (Settings → Environment Variables) for Production, and for Preview if preview deployments should accept sign-ups. See `.env.example`. Never commit a real webhook URL.

The missed-call block on the page is a timer-only simulation. It does not place calls or send texts.
