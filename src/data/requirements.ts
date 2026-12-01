/**
 * Required documents per loan type.
 *
 * To edit the wording, change messages/{en,sw}.json → `requirements.items.<id>`.
 * To add or remove an item, add/remove its id here AND add the text in both message files.
 */
export type RequirementTab = "all" | "salary" | "group" | "business" | "asset";

export const requirements: Record<RequirementTab, string[]> = {
  all: ["nida", "photos", "phone", "address"],
  salary: ["employerLetter", "payslips", "bankStatement", "employmentContract"],
  group: ["groupCertificate", "memberList", "minutes", "memberIds"],
  business: ["businessLicence", "tin", "businessStatements", "businessLocation", "collateral"],
  asset: ["proforma", "assetId", "guarantor", "downPayment"],
};

export const requirementTabs = Object.keys(requirements) as RequirementTab[];
