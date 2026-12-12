# AI marketing agency landing page

Next.js (App Router), TypeScript, Tailwind CSS v4, lucide-react, Geist. No database.

## Run locally (Node 20.9 or newer)

    npm install
    npm run dev        # http://localhost:3000

`npm install` covers everything in package.json: next, react, react-dom,
lucide-react, geist, and for development typescript, tailwindcss,
@tailwindcss/postcss and the type packages.

## Deploy to Vercel

Push this folder to a Git repository and import it at vercel.com/new,
or run `npx vercel` inside the folder. No build settings need changing.

## Before you publish

1. **Lead capture.** Set `NEXT_PUBLIC_LEAD_ENDPOINT` to a URL that accepts a JSON POST
   from the browser. Without it the form shows a confirmation but **the email is not saved**.
   Redeploy after changing any `NEXT_PUBLIC_` variable.
2. Set `NEXT_PUBLIC_BOOKING_URL` (otherwise "Book Strategy Call" scrolls to the email form)
   and `NEXT_PUBLIC_SITE_URL` (used for social sharing images).
3. Replace the brand name in `lib/site.ts`.
4. Confirm 3.4x, -42% and 24/7 with real data (`components/Metrics.tsx`, `components/Hero.tsx`).
5. Replace the estimator assumptions in `lib/estimator.ts`.
6. Add legal text in `app/privacy` and `app/terms`.
