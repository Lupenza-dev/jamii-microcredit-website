import { z } from "zod";
import { siteConfig } from "@/config/site";
import { loanKeys } from "@/data/loans";

/**
 * Shared zod schemas (client + server).
 * Error messages are *message keys* under `validation.*` in messages/{en,sw}.json,
 * so they are translated at render time.
 */

/** Tanzanian mobile: 07xx/06xx (10 digits) or +255 7xx/6xx / 255 7xx. Spaces and dashes allowed. */
export const TZ_PHONE_REGEX = /^(?:\+?255|0)[67]\d{8}$/;

export function normalizePhone(value: string): string {
  return value.replace(/[\s-]/g, "");
}

const phone = z
  .string()
  .trim()
  .min(1, "required")
  .refine((v) => TZ_PHONE_REGEX.test(normalizePhone(v)), "phone");

const requiredText = (max = 120) => z.string().trim().min(1, "required").max(max, "tooLong");

const optionalAmount = z.number().positive("positive").optional();

// ── Contact / call-back form ────────────────────────────────────────────────
export const contactSchema = z.object({
  name: z.string().trim().min(3, "nameMin").max(100, "tooLong"),
  phone,
  interest: z.enum([...loanKeys, "general"], { error: "required" }),
  message: z.string().trim().max(1000, "tooLong"),
  /** Honeypot: must stay empty. Bots fill every field. */
  website: z.string().max(0).optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;

// ── Loan application ────────────────────────────────────────────────────────
export const applySchema = z
  .object({
    // Step 1: loan
    loanType: z.enum(loanKeys, { error: "loanType" }),
    amount: z
      .number({ error: "required" })
      .min(siteConfig.minLoan, "amountMin")
      .max(siteConfig.maxLoan, "amountMax"),
    term: z
      .number({ error: "required" })
      .int()
      .min(siteConfig.minTermMonths, "termRange")
      .max(siteConfig.maxTermMonths, "termRange"),
    purpose: z.string().trim().min(3, "required").max(300, "tooLong"),
    // Step 2: personal
    fullName: z.string().trim().min(3, "nameMin").max(100, "tooLong"),
    phone,
    email: z.union([z.literal(""), z.email("email")]),
    nida: z
      .string()
      .trim()
      .refine((v) => v === "" || /^\d{20}$/.test(v.replace(/[\s-]/g, "")), "nida"),
    region: requiredText(60),
    district: requiredText(60),
    // Step 3: employment / business (conditionally required, see superRefine)
    employer: z.string().trim().max(120, "tooLong").optional(),
    monthlySalary: optionalAmount,
    groupName: z.string().trim().max(120, "tooLong").optional(),
    memberCount: z.number().int().min(5, "memberCount").max(500, "tooLong").optional(),
    businessType: z.string().trim().max(120, "tooLong").optional(),
    monthlyRevenue: optionalAmount,
    assetDescription: z.string().trim().max(200, "tooLong").optional(),
    assetPrice: optionalAmount,
    // Step 4: consent
    consentTerms: z.boolean().refine((v) => v, "consent"),
    consentContact: z.boolean().refine((v) => v, "consent"),
    website: z.string().max(0).optional(),
  })
  .superRefine((data, ctx) => {
    const need = (field: keyof typeof data) => {
      const value = data[field];
      if (value === undefined || value === "" || (typeof value === "number" && Number.isNaN(value))) {
        ctx.addIssue({ code: "custom", path: [field], message: "required" });
      }
    };
    switch (data.loanType) {
      case "salary":
        need("employer");
        need("monthlySalary");
        break;
      case "group":
        need("groupName");
        need("memberCount");
        break;
      case "business":
        need("businessType");
        need("monthlyRevenue");
        break;
      case "asset":
        need("assetDescription");
        need("assetPrice");
        break;
    }
  });

export type ApplyInput = z.infer<typeof applySchema>;

/** Fields validated on each step of the multi-step form. */
export const applyStepFields = {
  loan: ["loanType", "amount", "term", "purpose"],
  personal: ["fullName", "phone", "email", "nida", "region", "district"],
  work: [
    "employer",
    "monthlySalary",
    "groupName",
    "memberCount",
    "businessType",
    "monthlyRevenue",
    "assetDescription",
    "assetPrice",
  ],
  review: ["consentTerms", "consentContact"],
} as const satisfies Record<string, readonly (keyof ApplyInput)[]>;

export const workFieldsByType = {
  salary: ["employer", "monthlySalary"],
  group: ["groupName", "memberCount"],
  business: ["businessType", "monthlyRevenue"],
  asset: ["assetDescription", "assetPrice"],
} as const;
