import type { AbstractIntlMessages } from "next-intl";

/**
 * Only ship the translation namespaces that client components actually use,
 * keeping the JS payload small for low-end phones. Server components read the
 * full catalogue directly.
 */
const clientNamespaces = [
  "common",
  "nav",
  "theme",
  "language",
  "footer",
  "calculator",
  "contactCta",
  "apply",
  "validation",
  "testimonials",
  "requirements",
  "stats",
  "error",
] as const;

type Messages = AbstractIntlMessages;

export function pickClientMessages(all: Messages): Messages {
  const picked: Messages = {};
  for (const ns of clientNamespaces) {
    if (all[ns] !== undefined) picked[ns] = all[ns];
  }
  // Loans: only titles + short descriptions (header dropdown, calculator, forms).
  const loans = all.loans as Messages | undefined;
  const items = loans?.items as Record<string, Messages> | undefined;
  if (items) {
    picked.loans = {
      items: Object.fromEntries(
        Object.entries(items).map(([key, value]) => [key, { title: value.title, short: value.short }]),
      ) as Messages,
    };
  }
  return picked;
}
