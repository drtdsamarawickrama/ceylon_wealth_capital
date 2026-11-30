# Ceylon Wealth Capital (Pvt) Ltd. — Corporate Website

A multi-page corporate website built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Zod.

## Route Architecture

- `/` — Home
- `/about` — About Us
- `/vision` — Our Vision
- `/mission` — Our Mission
- `/our-values` — Our Values
- `/our-approach` — Our Approach
- `/services` — Services Overview
- `/services/[slug]` — Individual Service Details (data-driven, returns 404 when unpublished)
- `/insights` — Insights Listing
- `/insights/[slug]` — Individual Article Details (data-driven, returns 404 when unpublished)
- `/contact` — Contact Us (with validated enquiry form & `/api/contact`)
- `/privacy-policy` — Privacy Policy
- `/disclaimer` — Disclaimer
- `/terms-and-conditions` — Terms & Conditions
- Custom 404 Not Found page (`src/app/not-found.tsx`)

## Central Content Management

All corporate copy, services, insights, and legal notices are managed centrally under `src/content/`:

- `src/content/company.ts` — Brand identity, hero, vision, mission, values, approach, and verified contact details
- `src/content/navigation.ts` — Header dropdowns and footer navigation
- `src/content/services.ts` — Approved services registry (`published: true` required to display)
- `src/content/insights.ts` — Approved insights/articles registry (`published: true` required to display)
- `src/content/legal.ts` — Editable legal documents marked for corporate/legal review

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
NEXT_PUBLIC_SITE_URL=https://your-verified-domain.com
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=enquiries@your-verified-domain.com
CONTACT_FROM_EMAIL=website@your-verified-domain.com
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/).
3. Add `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Project Settings -> Environment Variables.
4. Deploy.
