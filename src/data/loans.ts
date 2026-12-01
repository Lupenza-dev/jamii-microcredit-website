import { Bike, BriefcaseBusiness, Store, UsersRound, type LucideIcon } from "lucide-react";

/**
 * Loan products. Text lives in messages/{en,sw}.json under `loans.items.<key>`;
 * this file holds the structure and the numbers.
 */
export type LoanKey = "group" | "salary" | "asset" | "business";

export interface LoanProduct {
  key: LoanKey;
  /** URL segment under /loans */
  slug: "group-loans" | "salary-loans" | "asset-financing" | "business-loans";
  icon: LucideIcon;
  /** Indicative limits in TZS. PLACEHOLDER: confirm with Jamii */
  minAmount: number;
  maxAmount: number;
  maxTermMonths: number;
  /** Example used on the detail page's "example calculation" */
  example: { amount: number; months: number };
  /** Number of feature bullets in messages (loans.items.<key>.features.0..n-1) */
  featureCount: number;
  /** Number of FAQ entries in messages (loans.items.<key>.faq.0..n-1) */
  faqCount: number;
  /** Image in /public/images (see public/images/README.md) */
  image: string;
}

export const loans: LoanProduct[] = [
  {
    key: "group",
    slug: "group-loans",
    icon: UsersRound,
    minAmount: 100_000,
    maxAmount: 20_000_000,
    maxTermMonths: 12,
    example: { amount: 2_000_000, months: 6 },
    featureCount: 5,
    faqCount: 3,
    image: "/images/loan-group.svg",
  },
  {
    key: "salary",
    slug: "salary-loans",
    icon: BriefcaseBusiness,
    minAmount: 200_000,
    maxAmount: 30_000_000,
    maxTermMonths: 36,
    example: { amount: 3_000_000, months: 12 },
    featureCount: 5,
    faqCount: 3,
    image: "/images/loan-salary.svg",
  },
  {
    key: "asset",
    slug: "asset-financing",
    icon: Bike,
    minAmount: 500_000,
    maxAmount: 50_000_000,
    maxTermMonths: 24,
    example: { amount: 4_500_000, months: 18 },
    featureCount: 5,
    faqCount: 3,
    image: "/images/loan-asset.svg",
  },
  {
    key: "business",
    slug: "business-loans",
    icon: Store,
    minAmount: 300_000,
    maxAmount: 50_000_000,
    maxTermMonths: 24,
    example: { amount: 5_000_000, months: 12 },
    featureCount: 5,
    faqCount: 3,
    image: "/images/loan-business.svg",
  },
];

export const loanKeys = loans.map((l) => l.key) as [LoanKey, ...LoanKey[]];

export function getLoanBySlug(slug: string): LoanProduct | undefined {
  return loans.find((l) => l.slug === slug);
}

export function getLoanByKey(key: string): LoanProduct | undefined {
  return loans.find((l) => l.key === key);
}

/** Helper for iterating numbered message entries, e.g. features.0 … features.4 */
export function range(n: number): number[] {
  return Array.from({ length: n }, (_, i) => i);
}
