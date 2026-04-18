# Meridian — Coming Soon

Editorial coming-soon landing page for **Meridian**, a specialty coffee brand.

## What was built
- Astro 6 + server adapter for Vercel
- Tailwind v4 via `@tailwindcss/vite`
- Dark/light editorial aesthetic with Fraunces (serif) + Inter (sans)
- Hero, brand story, craft pillars, email capture, footer
- `POST /api/subscribe` endpoint writing to Supabase `meridian_subscribers`
- Schema.org Organization + WebSite JSON-LD, sitemap, robots
- Required `meridian_content` table for the Harbor content hook

## Env
See `.env.example`. Required:
- `PUBLIC_SUPABASE_URL`
- `PUBLIC_SUPABASE_ANON_KEY`
- `PUBLIC_SITE_URL`

## Develop
```bash
npm install
npm run dev
```

## Deploy
Auto-deploys to Vercel on push to `main`.

## Next steps
- Hook up a custom domain (e.g. `meridiancoffee.co`) in Vercel.
- Verify a real sending domain in Resend and wire up a welcome-email trigger on new subscribers.
- Add a `/blog` route that reads from `meridian_content` once Harbor starts writing articles.
