# Jamii Microcredit Website

Marketing website for **Jamii Microcredit**, a microfinance institution in Tanzania.
Bilingual (**English / Kiswahili**), light/dark theme, mobile-first, built for low-end Android phones and slow networks.

**Stack:** Next.js 16 (App Router, TypeScript strict) · Tailwind CSS v4 · shadcn/ui (Radix) · next-intl · next-themes ·
react-hook-form + zod · motion · lucide-react · Vitest

---

## 1. Running it

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en or /sw by browser language
npm run build      # production build (all pages are statically generated)
npm start          # serve the production build
npm run lint       # ESLint
npm test           # Vitest: loan calculator formulas + translation completeness
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the real domain before deploying.

---

## 2. Editing content (no coding needed for most changes)

| What | Where |
|---|---|
| Phone numbers, WhatsApp, email, address, map location, working hours, branches | `src/config/site.ts` |
| Interest rate (3.5%/month), **interest method** (flat / reducing), min/max loan, terms | `src/config/site.ts` |
| Licence number, repayment details (Lipa Namba, bank, account), social links | `src/config/site.ts` |
| Stats bar figures (customers, TZS disbursed, branches, years) | `src/config/site.ts` → `stats` |
| **All wording** on the site, in both languages | `messages/en.json` and `messages/sw.json` |
| Loan products: limits, max term, example calculation, image | `src/data/loans.ts` (text in `messages/*.json` → `loans.items`) |
| Required documents per loan type | `src/data/requirements.ts` (text in `messages/*.json` → `requirements.items`) |
| FAQ questions shown on home / FAQ page | `src/data/faqs.ts` (text in `messages/*.json` → `faq.items`) |
| Testimonials | `src/data/testimonials.ts` (quotes in `messages/*.json` → `testimonials.items`) |
| Privacy policy / Terms | `messages/*.json` → `legal.privacy` / `legal.terms` |
| Tanzanian regions on the apply form | `src/data/regions.ts` |

**Rules for translations**
- Every key must exist in **both** `en.json` and `sw.json` with the same `{placeholders}` and `<tags>`.
  `npm test` fails if they drift apart.
- `{rate}`, `{min}`, `{max}`, `{phone}`… are filled in automatically from `site.ts`. Keep them as they are.

**Empty values hide things.** An empty social link hides its icon; empty repayment details show
"Payment details will be shared by your loan officer".

---

## 3. Images

See [`public/images/README.md`](public/images/README.md) for the full list of images needed, sizes,
and how to swap the placeholder illustrations for real photos. Always use `next/image`.

The supplied logo JPEGs have a fake checkerboard "transparency" baked in, so the logo was redrawn as SVG
(`src/components/shared/logo.tsx`, `src/app/icon.svg`). Ask the designer for official SVG files.

---

## 4. Forms (apply + call-back)

- Both forms validate in the browser **and** on the server with the same zod schemas (`src/lib/validations.ts`).
- They submit through **Server Actions** in `src/lib/actions.ts`, which currently **only log** the submission.
  👉 Search for `TODO` in that file to connect email / SMS / CRM / the loan management system.
- Spam protection: a hidden honeypot field. Consider adding rate limiting or Cloudflare Turnstile at launch.
- No personal data is stored in the browser (no localStorage).
- The reference number (`JMC-YYMMDD-XXXXX`) is generated in the browser for now. Generate it on the
  server once a real backend exists.

---

## 5. Project structure

```
messages/en.json, sw.json      All user-facing text
src/
  app/[locale]/...             Routes: /, /loans, /loans/[slug], /how-to-apply, /about,
                               /contact, /apply, /faq, /privacy, /terms (+ not-found, error, OG image)
  app/sitemap.ts, robots.ts, icon.svg
  components/
    layout/                    header, mobile-nav, top-bar, footer, floating-actions (WhatsApp + mobile bar)
    sections/                  hero, stats, loan products, calculator, how-to-apply, requirements,
                               disbursement & repayment, why choose, testimonials, vision & mission, FAQ, contact CTA
    apply/                     multi-step application form + success screen
    shared/                    section-heading, page-hero, logo, theme-toggle, language-switcher, motion, json-ld…
    ui/                        shadcn/ui components
  config/site.ts               Brand constants (single source of truth)
  data/                        loans, requirements, testimonials, faqs, regions
  lib/                         loan-calculator (+ tests), validations, actions, format, seo
  i18n/                        next-intl routing, navigation, request config
  proxy.ts                     Locale detection & redirects (Next 16 "proxy", formerly middleware)
```

**Notes for developers**
- Pages are Server Components and statically generated per locale. `"use client"` is used only for the header,
  calculator, forms, carousel, counters and theme/language toggles.
- Only the translation namespaces needed by client components are sent to the browser
  (`src/lib/client-messages.ts`). If a new client component uses another namespace, add it there.
- `cacheComponents` is turned off in `next.config.ts`. Plain static generation is the simplest fit for this
  site and the most compatible with next-intl.
- The shadcn registry no longer ships the old `form` component. Forms use react-hook-form directly with shadcn
  `Field` primitives (`src/components/ui/field.tsx`), the current recommended pattern.
- Loan calculator: `src/lib/loan-calculator.ts`
  - Flat: `interest = P × r × n`, `installment = (P + interest) / n`
  - Reducing balance: `installment = P × r / (1 − (1 + r)^−n)`

---

## 6. Deploying

### Option A: Vercel (simplest)
1. Push the repo to GitHub and import it at vercel.com.
2. Set `NEXT_PUBLIC_SITE_URL` in Project → Settings → Environment Variables.
3. Add the custom domain. Done. Every push redeploys.

### Option B: Your own VPS (Node.js)
```bash
npm ci
npm run build
PORT=3000 npm start          # run behind Nginx/Caddy with HTTPS; keep alive with pm2 or systemd
# e.g. pm2 start npm --name jamii -- start
```
Server Action logs (form submissions) go to the Node process stdout until a real integration is added.

---

## 7. ✅ Pre-launch checklist

**Contact & brand (`src/config/site.ts`)**
- [ ] Real phone numbers (`phone`, `phoneSecondary`) and **WhatsApp** number (digits only, e.g. `255712345678`)
- [ ] Real email, head-office address, P.O. Box, and map coordinates (`geo`) or `mapEmbedUrl`
- [ ] Real branches list (city, address, phone)
- [ ] Working hours confirmed
- [ ] **Bank of Tanzania licence number** (`licenceNumber`)
- [ ] Repayment details: Lipa Namba, bank name, account number
- [ ] Social media links
- [ ] Production URL (`NEXT_PUBLIC_SITE_URL`)

**Pricing & products**
- [ ] **Confirm the interest method** (`interestMethod`: `"flat"` or `"reducing"`). It changes every calculator figure
- [ ] Confirm 3.5%/month and any fees that must be disclosed
- [ ] Confirm min/max loan amounts and terms per product (`src/data/loans.ts`, `site.ts`)
- [ ] Confirm disbursement time (`disbursementHours`) and required documents (`src/data/requirements.ts`)

**Content**
- [ ] **Real stats** in `stats` (currently placeholder figures)
- [ ] **Real testimonials with written client consent**, then set `testimonialsArePlaceholders = false` in `src/data/testimonials.ts`
- [ ] Real founding story on the About page (`about.story` in both message files) and leadership team
- [ ] Real photos (see `public/images/README.md`) and official logo SVGs
- [ ] Kiswahili copy proof-read by a native speaker on the Jamii team

**Legal & compliance**
- [ ] **Privacy Policy and Terms reviewed by a lawyer** (remove the placeholder banner text `legal.placeholder`)
- [ ] Update `LAST_UPDATED` in `src/components/shared/legal-page.tsx`
- [ ] Confirm wording of the licence statement and any BoT disclosure requirements

**Technical**
- [ ] Connect form submissions to email/SMS/CRM (`TODO`s in `src/lib/actions.ts`); stop logging personal data
- [ ] Add rate limiting / CAPTCHA if spam appears
- [ ] Run Lighthouse (mobile) on Home, a loan page and Apply; targets: Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO ≥ 95
- [ ] Submit `https://<domain>/sitemap.xml` to Google Search Console
- [ ] `npm run build && npm run lint && npm test` all pass
