"use server";

import { applySchema, contactSchema, normalizePhone, type ApplyInput, type ContactInput } from "./validations";

export type ActionResult = { ok: true } | { ok: false; error: "validation" | "server" };

/**
 * Contact / call-back request.
 * Validates on the server (never trust the client) and, for now, logs the payload.
 */
export async function submitContact(input: ContactInput): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "validation" };

  // Honeypot filled → silently accept so bots learn nothing.
  if (parsed.data.website) return { ok: true };

  const { website: _honeypot, ...data } = parsed.data;
  void _honeypot;
  const payload = { ...data, phone: normalizePhone(data.phone), receivedAt: new Date().toISOString() };

  // TODO: integrate email / SMS / CRM here (e.g. send to loans@…, push to CRM, SMS the duty officer).
  console.info("[contact] new call-back request", payload);

  return { ok: true };
}

/**
 * Loan application.
 * The reference number is generated client-side (for now) and passed through for logging.
 */
export async function submitApplication(input: ApplyInput, reference: string): Promise<ActionResult> {
  const parsed = applySchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "validation" };
  if (parsed.data.website) return { ok: true };

  const ref = /^JMC-[A-Z0-9-]{4,20}$/.test(reference) ? reference : "INVALID";
  const { website: _honeypot, ...data } = parsed.data;
  void _honeypot;

  // TODO: integrate email / SMS / CRM / loan management system here.
  // Do not log full personal data (e.g. NIDA) in production; send it to a secure system instead.
  console.info("[apply] new loan application", {
    reference: ref,
    loanType: data.loanType,
    amount: data.amount,
    term: data.term,
    region: data.region,
    receivedAt: new Date().toISOString(),
  });

  return { ok: true };
}
