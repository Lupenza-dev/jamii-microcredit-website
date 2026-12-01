import type { InterestMethod } from "@/config/site";

export interface LoanInput {
  /** Principal in TZS */
  principal: number;
  /** Monthly interest rate as a decimal, e.g. 0.035 for 3.5% */
  monthlyRate: number;
  /** Term in months */
  months: number;
  method: InterestMethod;
}

export interface LoanResult {
  monthlyInstallment: number;
  totalInterest: number;
  totalRepayment: number;
}

/** Flat rate: interest = P × r × n; installment = (P + interest) / n */
export function calculateFlat(principal: number, monthlyRate: number, months: number): LoanResult {
  if (principal <= 0 || months <= 0) return zero();
  const totalInterest = principal * monthlyRate * months;
  const totalRepayment = principal + totalInterest;
  return {
    monthlyInstallment: totalRepayment / months,
    totalInterest,
    totalRepayment,
  };
}

/** Reducing balance (amortised): installment = P × r / (1 − (1 + r)^−n) */
export function calculateReducing(principal: number, monthlyRate: number, months: number): LoanResult {
  if (principal <= 0 || months <= 0) return zero();
  const monthlyInstallment =
    monthlyRate === 0 ? principal / months : (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
  const totalRepayment = monthlyInstallment * months;
  return {
    monthlyInstallment,
    totalInterest: totalRepayment - principal,
    totalRepayment,
  };
}

export function calculateLoan({ principal, monthlyRate, months, method }: LoanInput): LoanResult {
  return method === "reducing"
    ? calculateReducing(principal, monthlyRate, months)
    : calculateFlat(principal, monthlyRate, months);
}

function zero(): LoanResult {
  return { monthlyInstallment: 0, totalInterest: 0, totalRepayment: 0 };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
