import { describe, expect, it } from "vitest";
import { calculateFlat, calculateLoan, calculateReducing, clamp } from "./loan-calculator";

describe("calculateFlat", () => {
  it("computes interest as P × r × n", () => {
    const r = calculateFlat(1_000_000, 0.035, 12);
    expect(r.totalInterest).toBeCloseTo(420_000, 6);
    expect(r.totalRepayment).toBeCloseTo(1_420_000, 6);
    expect(r.monthlyInstallment).toBeCloseTo(1_420_000 / 12, 6);
  });

  it("handles a one-month term", () => {
    const r = calculateFlat(500_000, 0.035, 1);
    expect(r.totalInterest).toBeCloseTo(17_500, 6);
    expect(r.monthlyInstallment).toBeCloseTo(517_500, 6);
  });

  it("returns zeros for invalid inputs", () => {
    expect(calculateFlat(0, 0.035, 12).totalRepayment).toBe(0);
    expect(calculateFlat(1_000_000, 0.035, 0).monthlyInstallment).toBe(0);
  });
});

describe("calculateReducing", () => {
  it("matches the standard amortisation formula", () => {
    const P = 1_000_000;
    const rate = 0.035;
    const n = 12;
    const expected = (P * rate) / (1 - Math.pow(1 + rate, -n));
    const r = calculateReducing(P, rate, n);
    expect(r.monthlyInstallment).toBeCloseTo(expected, 6);
    // Known value: ~103,484.10 TZS
    expect(r.monthlyInstallment).toBeCloseTo(103_484.1, 0);
    expect(r.totalRepayment).toBeCloseTo(expected * n, 6);
    expect(r.totalInterest).toBeCloseTo(expected * n - P, 6);
  });

  it("charges less total interest than flat for multi-month terms", () => {
    const flat = calculateFlat(2_000_000, 0.035, 6);
    const reducing = calculateReducing(2_000_000, 0.035, 6);
    expect(reducing.totalInterest).toBeLessThan(flat.totalInterest);
  });

  it("equals flat for a single month", () => {
    const flat = calculateFlat(800_000, 0.035, 1);
    const reducing = calculateReducing(800_000, 0.035, 1);
    expect(reducing.totalRepayment).toBeCloseTo(flat.totalRepayment, 6);
  });

  it("handles a zero rate", () => {
    const r = calculateReducing(1_200_000, 0, 12);
    expect(r.monthlyInstallment).toBe(100_000);
    expect(r.totalInterest).toBe(0);
  });
});

describe("calculateLoan", () => {
  it("dispatches on method", () => {
    const base = { principal: 1_000_000, monthlyRate: 0.035, months: 12 };
    expect(calculateLoan({ ...base, method: "flat" })).toEqual(calculateFlat(1_000_000, 0.035, 12));
    expect(calculateLoan({ ...base, method: "reducing" })).toEqual(calculateReducing(1_000_000, 0.035, 12));
  });
});

describe("clamp", () => {
  it("bounds values", () => {
    expect(clamp(5, 1, 3)).toBe(3);
    expect(clamp(-1, 1, 3)).toBe(1);
    expect(clamp(2, 1, 3)).toBe(2);
  });
});
