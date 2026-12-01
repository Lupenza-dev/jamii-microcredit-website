/**
 * FAQ ids. Question/answer text lives in messages/{en,sw}.json → `faq.items.<id>.{q,a}`.
 * The home page shows `homeFaqs`; the /faq page shows every group.
 */
export const faqGroups = {
  general: ["howMuch", "interest", "approvalTime", "collateral", "noBranch"],
  repayment: ["earlyRepayment", "mobileMoney", "missedPayment", "schedule"],
  application: ["documents", "multipleLoans", "afterApply"],
} as const;

export type FaqGroup = keyof typeof faqGroups;
export type FaqId = (typeof faqGroups)[FaqGroup][number];

export const homeFaqs: FaqId[] = [
  "howMuch",
  "interest",
  "approvalTime",
  "collateral",
  "earlyRepayment",
  "mobileMoney",
  "missedPayment",
  "noBranch",
];
