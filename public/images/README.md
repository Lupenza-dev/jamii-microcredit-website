# Images

The site currently uses **on-brand SVG placeholder illustrations**. Replace them with real photos of
Tanzanian / East African customers, groups and staff **(with written consent from everyone pictured)**.

## How to replace an image

1. Export the photo as `.jpg` or `.webp`, ideally **1600 × 1200 px (4:3)**, under ~300 KB.
2. Put it in this folder using the filename below (e.g. `loan-group.jpg`).
3. Update the path where it is referenced (`.svg` → `.jpg`):
   - Loan images → `src/data/loans.ts` (`image` field)
   - About image → `src/app/[locale]/about/page.tsx`
4. `next/image` automatically optimises, resizes and lazy-loads photos (AVIF/WebP).

## Images needed

| File | Where it appears | Suggested subject |
|---|---|---|
| `loan-group.svg` → `loan-group.jpg` | Group Loans page + loans overview | A women's or youth savings group (VICOBA) meeting, smiling, with a loan officer |
| `loan-salary.svg` → `loan-salary.jpg` | Quick Salary Loans page | A teacher, nurse or office worker at their workplace |
| `loan-asset.svg` → `loan-asset.jpg` | Asset Financing page | A bodaboda or bajaji rider with their vehicle; or an artisan with new equipment |
| `loan-business.svg` → `loan-business.jpg` | Business Loans page | A shop owner / market trader (e.g. Kariakoo) in front of a stocked shop |
| `about-community.svg` → `about-community.jpg` | About page, "Our story" | Jamii staff with customers in the community, or a branch exterior |
| `team/ceo.jpg`, `team/cfo.jpg`, `team/credit.jpg`, `team/operations.jpg` *(optional)* | About page, leadership | Professional headshots, square, ≥ 400 × 400 px |
| `testimonials/<id>.jpg` *(optional)* | Testimonials carousel | Real customer photos, used only with consent (set `avatar` in `src/data/testimonials.ts`) |

## Logo

The logo mark is drawn as SVG in `src/components/shared/logo.tsx` (and `src/app/icon.svg` for the favicon),
so it stays sharp and adapts to light/dark mode. The supplied `jamii_logo.jpeg` / `jamii_icon.jpeg`
have a checkerboard *baked into the image* (not real transparency), so they can't be used on coloured
backgrounds. Ask the designer for **SVG** (or transparent PNG) versions of the logo in:
full colour, white/light (for dark mode), and a square icon.
