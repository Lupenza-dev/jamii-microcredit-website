# Build Prompt: Jamii Microcredit Website

> Paste this whole file into Claude Code, or save it as `CLAUDE.md` / `PROMPT.md` in an empty folder and tell Claude Code: *"Read PROMPT.md and build the website it describes."*

---

## 1. Role & Goal

You are a senior frontend engineer and product designer. Build a **production-ready, highly professional marketing website** for **Jamii Microcredit**, a microfinance institution in Tanzania.

The site must:
- Build trust (licensed, transparent, secure, local)
- Explain loan products clearly
- Turn visitors into applicants (apply online, call, WhatsApp, or visit a branch)
- Work well on low-end Android phones and slow mobile networks (most visitors use mobile)
- Support **Dark Mode** and **Language switching (English / Kiswahili)**

Work in phases (see Section 12). After each phase, run `npm run build` and `npm run lint`, and fix every error before moving on.

---

## 2. Tech Stack (required)

| Concern | Choice |
|---|---|
| Framework | **Next.js (latest stable, App Router)** with **TypeScript** (strict mode) |
| Styling | **Tailwind CSS** (the version that ships with the current `create-next-app`) |
| UI components | **shadcn/ui** (init with `npx shadcn@latest init`, add components as needed) |
| Icons | `lucide-react` |
| Dark mode | `next-themes` (class strategy, system default, no flash on load) |
| i18n | `next-intl` with locale routing: `/en/...` and `/sw/...` |
| Forms | `react-hook-form` + `zod` + shadcn `Form` components |
| Animation | `motion` (Framer Motion): subtle only, and respect `prefers-reduced-motion` |
| Fonts | `next/font`: **Plus Jakarta Sans** (headings) + **Inter** (body), or a similarly professional pair |
| Images | `next/image` only |
| Package manager | npm |

shadcn components to install as needed: `button, card, badge, input, textarea, select, label, form, tabs, accordion, dialog, sheet, navigation-menu, dropdown-menu, separator, slider, carousel, avatar, tooltip, sonner, radio-group, checkbox`.

Do **not** add a backend database. Form submission goes to a Next.js **Server Action** or Route Handler that validates with zod and, for now, logs the payload and returns success. Leave a clear `TODO` where email/SMS/CRM integration will go.

---

## 3. Brand & Design Direction

**Personality:** trustworthy, warm, modern, community-focused ("Jamii" means community). Think of a modern bank, made approachable. Avoid generic template looks, stocky clichés and loud gradients.

**Color palette** (define as CSS variables in shadcn's theme so light and dark both work):
- Primary: deep emerald / teal green (growth, trust), e.g. `#0F766E`
- Accent: warm gold / amber (prosperity) for highlights and key CTAs, e.g. `#D97706`
- Neutrals: slate scale
- Dark mode: deep navy-slate background (`#0B1220`-ish) rather than pure black. Primary green brightened for contrast. Cards slightly lighter than the background.
- All text/background pairs must meet **WCAG AA contrast** in both themes.

**Visual style:**
- Generous whitespace, 8px spacing rhythm, max content width ~1200px
- Rounded corners (`rounded-2xl` on cards), soft shadows in light mode, subtle borders in dark mode
- Clear typographic hierarchy; large confident hero headline
- Tasteful section backgrounds (alternating subtle tints, faint pattern or grid) for rhythm
- Illustrations or photos of **Tanzanian/East African** small-business owners, groups and workers. Use placeholder images from `/public/images/` with descriptive filenames, and list every image needed in `public/images/README.md` so real photos can be dropped in later
- Micro-interactions: hover lift on cards, smooth accordion, animated number counters, fade-up on scroll (once only)

Put brand constants (name, phone numbers, email, address, WhatsApp, social links, licence number, interest rate) in **one config file**, `src/config/site.ts`, so nothing is hard-coded across components.

---

## 4. Internationalization (English / Kiswahili)

- Locales: `en` (default) and `sw`.
- Routing: `/en`, `/sw`. Detect the browser language on first visit and remember the choice in a cookie.
- **Language switcher** in the header (desktop and mobile menu): globe icon + `EN | SW`, switching languages while staying on the same page.
- All UI text lives in `messages/en.json` and `messages/sw.json`. **No hard-coded strings in components.**
- Write natural, correct Kiswahili (Tanzanian usage), not word-for-word translation. Use standard terms: *mkopo* (loan), *riba* (interest), *marejesho* (repayment), *dhamana* (collateral), *vikundi* (groups), *mshahara* (salary), *wajasiriamali* (entrepreneurs), *Omba Mkopo* (Apply for a loan).
- Set `<html lang>` correctly per locale. Localized metadata (title, description, Open Graph) per page.
- Format currency as **TZS** using `Intl.NumberFormat` for the active locale (e.g. `TZS 1,500,000`).

---

## 5. Dark Mode

- `next-themes` with `attribute="class"`, `defaultTheme="system"`, `enableSystem`.
- Theme toggle in the header: shadcn `DropdownMenu` with **Light / Dark / System** and sun/moon icons, plus the same control in the mobile menu.
- No theme flash on first paint (`suppressHydrationWarning` on `<html>`).
- Check every section, image overlay, form, and the calculator in both themes. Logos and illustrations must stay readable in dark mode (provide a light logo variant if needed).

---

## 6. Site Map & Pages

```
/[locale]                    → Home (all key sections, condensed)
/[locale]/loans              → All loan products overview
/[locale]/loans/group-loans
/[locale]/loans/salary-loans       (Quick loans for salaried employees)
/[locale]/loans/asset-financing
/[locale]/loans/business-loans
/[locale]/how-to-apply       → Steps, requirements, disbursement, repayment
/[locale]/about              → Story, Vision, Mission, Values, Team (placeholders)
/[locale]/contact            → Branches, map, phone, WhatsApp, contact form
/[locale]/apply              → Online loan application form
/[locale]/faq
/[locale]/privacy            → Placeholder legal page
/[locale]/terms              → Placeholder legal page
```

Make loan detail pages **data-driven**: one template rendering from a typed `src/data/loans.ts` array, with translated content keys.

---

## 7. Global Layout

### Header (sticky, blurred background on scroll)
- Logo (text logo "Jamii Microcredit" with a simple mark is fine as a placeholder)
- Nav: Home · Loans (dropdown listing the 4 products with icon + one-line description) · How to Apply · About · Contact
- Right side: language switcher, theme toggle, **"Apply Now"** primary button
- Mobile: hamburger opens a shadcn `Sheet` holding the full nav, language switcher, theme toggle, Apply button, and a tap-to-call button

### Top bar (optional, thin, above the header on desktop)
- Phone number · email · working hours (e.g. Mon–Fri 8:00–17:00, Sat 8:00–13:00)

### Footer
- Logo + short description + licence statement placeholder: *"Licensed by the Bank of Tanzania as a Tier 2 Microfinance Service Provider. Licence No. [PLACEHOLDER]"*
- Columns: Loans · Company · Support · Contact (address, phone, email, hours)
- Social icons, language switcher, © year (dynamic)
- Links to Privacy and Terms

### Floating actions (mobile)
- Floating **WhatsApp** button (bottom-right) linking to `https://wa.me/<number>` with a pre-filled localized message
- Optional sticky bottom bar on mobile: **Call** · **WhatsApp** · **Apply**

---

## 8. Home Page Sections (in this order)

### 8.1 Hero
- Headline (EN): *"Financial support that grows with you and your community."*
- Headline (SW): *"Mikopo inayokua pamoja nawe na jamii yako."*
- Subheadline: fast approval, flexible repayment, transparent pricing
- **Prominent rate badge:** *"Loans from 3.5% interest per month"* / *"Mikopo kuanzia riba ya 3.5% kwa mwezi"*
- CTAs: **Apply Now** (primary) · **Calculate Your Loan** (secondary, scrolls to the calculator)
- Trust strip below: Licensed · Fast disbursement · No hidden fees · Local branches
- Right side: an image or a floating "loan summary card" mock-up showing amount, term and monthly payment

### 8.2 Stats bar (animated counters)
- e.g. Customers served · Loans disbursed (TZS) · Branches · Years of service. Use **placeholder numbers clearly marked in `site.ts`** so the client replaces them with real figures.

### 8.3 Loan Products (the 4 services)
A card grid. Each card has an icon, title, short description, 3 key features, "from 3.5% per month", and a **Learn More** link to the detail page.

1. **Group Loans (Mikopo ya Vikundi):** for community groups/VICOBA and women and youth groups; group guarantee instead of heavy collateral; weekly or monthly repayment.
2. **Quick Salary Loans (Mikopo ya Haraka kwa Waajiriwa):** for salaried employees of government and private employers; minimal paperwork; quick turnaround; repayment through salary deduction / employer check-off.
3. **Asset Financing (Mikopo ya Vifaa/Mali):** finance motorcycles (bodaboda), bajaji, equipment, machinery, or household assets; the asset can serve as security.
4. **Business Loans (Mikopo ya Biashara):** working capital and expansion for SMEs and entrepreneurs; flexible terms based on cash flow.

### 8.4 Loan Calculator (interactive, key conversion tool)
- Inputs: loan type (select), amount (slider + input, TZS), term in months (slider)
- Interest rate fixed at **3.5% per month** by default and read from `site.ts`
- Outputs: monthly installment, total interest, total repayment, and a small breakdown
- **Support both methods in code**, controlled by `site.ts` `interestMethod: "flat" | "reducing"`. Default to `"flat"` and leave a `// TODO: confirm with Jamii which method they use` comment.
  - Flat: `interest = P × r × n`; `installment = (P + interest) / n`
  - Reducing balance: `installment = P × r / (1 − (1 + r)^−n)`
- Disclaimer under the results (translated): *"This is an estimate only. Final terms depend on assessment and approval."*
- CTA: **"Apply for this loan"** goes to `/apply` with amount, term and type prefilled via query params
- Write unit tests (Vitest) for both formulas

### 8.5 How to Apply (4–5 step timeline)
1. **Choose your loan:** pick the product that fits you
2. **Prepare documents:** see requirements
3. **Apply:** online, by phone, on WhatsApp, or at a branch
4. **Assessment & approval:** we review quickly and contact you
5. **Receive your money:** disbursement

Include three equal "ways to apply" cards: **Apply Online** · **Call Us** (tap-to-call `tel:` link) · **Visit a Branch** (links to contact/map).

### 8.6 Requirements / Needed Details
Use shadcn `Tabs`, one tab per loan type, each with a checklist. Use these as editable defaults:
- **All loans:** NIDA ID (National ID) or valid ID, passport photos, phone number, residential address / local government (Serikali ya Mtaa) introduction letter
- **Salary loans:** employer introduction letter, last 3 payslips, bank statement (3–6 months), employment contract / ID
- **Group loans:** group registration certificate/constitution, member list, group meeting minutes approving the loan, members' IDs
- **Business loans:** business licence, TIN, business bank/mobile money statements, business location details, collateral details where applicable
- **Asset financing:** proforma invoice/quotation for the asset, ID, guarantor details, down payment (if required)

Keep all of this in a data file so the client can edit it easily.

### 8.7 Disbursement & Repayment
Two side-by-side cards.
- **Disbursement (Utoaji wa Mkopo):** funds sent by **bank transfer or mobile money (M-Pesa, Tigo Pesa/Mixx by Yas, Airtel Money, HaloPesa)** after approval; typical timeline placeholder (e.g. "within 24–72 hours after approval").
- **Repayment (Marejesho):** options are mobile money, bank deposit, salary deduction (for salary loans), or at a branch. Weekly or monthly schedules. Show a reminder that early repayment is welcome. Include a placeholder for the **paybill / lipa namba / account details** from `site.ts`.

### 8.8 Why Choose Jamii
Icon grid with 6 items: transparent pricing (3.5%/month) · fast approval · flexible repayment · local and community-focused · secure and licensed · friendly loan officers.

### 8.9 Testimonials
- shadcn `Carousel` of cards: quote, name, occupation/location (e.g. "Mama Lishe, Kariakoo"), avatar, star rating
- **Important:** fill with clearly marked **placeholder content** in `src/data/testimonials.ts` with a comment saying they *must be replaced with real client testimonials, used with the clients' consent, before launch*. Do not present invented testimonials as real.
- Autoplay with pause on hover, accessible prev/next controls, swipe on mobile

### 8.10 Vision & Mission (short block on home, full version on /about)
- **Vision (placeholder):** *"To be the most trusted microfinance partner empowering Tanzanian communities to achieve financial independence."*
- **Mission (placeholder):** *"To provide accessible, affordable and responsible financial services to individuals, groups and businesses, with integrity and a deep commitment to our customers' growth."*
- **Core values:** Integrity · Customer focus · Transparency · Community · Innovation
- Write Kiswahili versions too.

### 8.11 FAQ (Accordion, 6–8 questions)
How much can I borrow? · How is interest calculated? · How long does approval take? · Do I need collateral? · Can I repay early? · Which mobile money options do you accept? · What if I miss a payment? · Can I apply without visiting a branch?

### 8.12 Visit Us or Call Us (Contact CTA band)
- Bold band in the primary color: *"Ready to grow? Visit us or call us today."*
- Big tap-to-call phone number, WhatsApp button, branch address, working hours, and an **embedded Google Map** (iframe, lazy-loaded, placeholder coordinates in `site.ts`)
- Secondary short contact form (name, phone, loan interest, message)

---

## 9. Apply Page (`/apply`)

A **multi-step form** (shadcn + react-hook-form + zod) with a progress indicator:
1. **Loan details:** loan type, amount (TZS), term, purpose (prefill from query params)
2. **Personal details:** full name, phone (validate the Tanzanian format `+255` / `07xx` / `06xx`), email (optional), NIDA number (optional), region, district
3. **Employment / Business:** fields change by loan type (employer + monthly salary for salary loans; group name + member count for group loans; business type + monthly revenue for business loans; asset description + price for asset financing)
4. **Review & consent:** summary, checkbox to agree to terms and to being contacted, submit

- Validation messages translated into both languages
- On success: a confirmation screen with a reference number (generated client-side for now) and the next steps
- Toast notifications via `sonner`
- Basic spam protection: a honeypot field
- **Security note:** do not store sensitive data in localStorage. Send everything over the server action only.

---

## 10. Quality Requirements

**Performance**
- Lighthouse targets: Performance ≥ 90 (mobile), Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- Server Components by default; `"use client"` only where needed (calculator, forms, carousel, theme/language toggles)
- Optimized images, lazy-loaded map iframe, no heavy libraries beyond the stack above

**Accessibility**
- Semantic HTML, a single `h1` per page, labeled form fields, visible focus rings, keyboard-navigable menus/carousel/accordion, `aria-label`s on icon buttons, a skip-to-content link

**SEO**
- Localized `metadata` per page, `hreflang` alternates for en/sw, `sitemap.ts`, `robots.ts`, Open Graph image
- JSON-LD structured data: `FinancialService` / `LocalBusiness` with address, phone, opening hours

**Responsiveness**
- Mobile-first. Test at 360px, 768px, 1024px, 1440px. No horizontal scroll at any width.

**Code quality**
- Strict TypeScript, no `any`
- ESLint clean
- Clear structure:
  ```
  src/
    app/[locale]/...        # routes
    components/
      layout/               # header, footer, mobile-nav, floating-whatsapp
      sections/             # hero, loan-products, calculator, testimonials, ...
      ui/                   # shadcn components
      shared/               # theme-toggle, language-switcher, section-heading
    config/site.ts
    data/                   # loans.ts, requirements.ts, testimonials.ts, faqs.ts
    lib/                    # utils, loan-calculator.ts, validations.ts
    i18n/                   # next-intl routing & request config
  messages/en.json, messages/sw.json
  ```
- Reusable `SectionHeading` (eyebrow + title + description) used for every section's consistency

---

## 11. Content Placeholders to Expose in `src/config/site.ts`

```ts
export const siteConfig = {
  name: "Jamii Microcredit",
  shortName: "Jamii",
  interestRateMonthly: 0.035,            // 3.5% per month
  interestMethod: "flat" as "flat" | "reducing", // TODO confirm
  minLoan: 100_000,                      // TZS, placeholder
  maxLoan: 50_000_000,                   // TZS, placeholder
  minTermMonths: 1,
  maxTermMonths: 36,
  phone: "+255 7XX XXX XXX",
  phoneSecondary: "+255 6XX XXX XXX",
  whatsapp: "2557XXXXXXXX",
  email: "info@jamiimicrocredit.co.tz",
  address: "Plot XX, Street, Dar es Salaam, Tanzania",
  mapEmbedUrl: "",
  hours: { weekdays: "08:00 – 17:00", saturday: "08:00 – 13:00", sunday: "Closed" },
  licenceNumber: "[BoT Licence No. PLACEHOLDER]",
  repayment: { lipaNamba: "", bankName: "", accountNumber: "" },
  socials: { facebook: "", instagram: "", x: "", linkedin: "" },
  stats: { customers: 0, disbursedTZS: 0, branches: 0, years: 0 }, // replace with real figures
};
```

---

## 12. Build Phases

1. **Setup:** create-next-app (TS, Tailwind, App Router, `src/`), shadcn init, install deps, configure the theme colors for light and dark, fonts, next-themes, next-intl with en/sw routing. Verify the build.
2. **Layout:** header (desktop + mobile sheet), footer, theme toggle, language switcher, floating WhatsApp, `site.ts`, translation files skeleton.
3. **Home page:** all sections from Section 8, fully translated.
4. **Loan pages:** overview + data-driven detail template for the 4 products (hero, who it's for, features, requirements, example calculation, FAQ, CTA).
5. **How to Apply, About, Contact, FAQ, legal placeholders.**
6. **Apply form:** multi-step form, validation, server action, success state.
7. **Polish:** animations, dark-mode QA on every page, accessibility pass, SEO (metadata, sitemap, JSON-LD), Vitest tests for the calculator, Lighthouse check.
8. **Handover:** write `README.md` covering how to run it, how to edit content (`site.ts`, `data/`, `messages/`), how to replace images, how to deploy (Vercel, or `next build` + Node on a VPS), and a **pre-launch checklist** (real phone numbers, licence number, real testimonials with consent, real stats, confirmed interest method, privacy policy and terms reviewed by legal).

---

## 13. Definition of Done

- [ ] `npm run build` and `npm run lint` pass with zero errors
- [ ] Every page works in **English and Kiswahili**, and switching keeps the current page
- [ ] Every page looks polished in **Light, Dark and System** themes
- [ ] All 4 loan products have detail pages
- [ ] The loan calculator works, shows 3.5%/month, and is unit-tested
- [ ] How to apply, required details, disbursement, repayment, testimonials, vision & mission, and visit/call-us sections are all present
- [ ] The apply form validates, submits through a server action, and shows confirmation
- [ ] Fully responsive from 360px up; keyboard accessible
- [ ] No hard-coded user-facing strings and no hard-coded contact details outside `site.ts`
- [ ] README with the pre-launch checklist delivered

**Begin with Phase 1. After each phase, summarize what was built and what's next, then continue.**
