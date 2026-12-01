import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import sw from "../../messages/sw.json";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

/** Flatten to "a.b.0.c" → value */
function flatten(obj: Json, prefix = "", out: Record<string, Json> = {}): Record<string, Json> {
  if (obj !== null && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) flatten(v as Json, prefix ? `${prefix}.${k}` : k, out);
  } else {
    out[prefix] = obj;
  }
  return out;
}

/** Top-level ICU argument names, e.g. "{rate}" or "{count, plural, …}" → ["rate", "count"] */
function placeholders(value: Json): string[] {
  if (typeof value !== "string") return [];
  const names = new Set<string>();
  let depth = 0;
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (ch === "{") {
      if (depth === 0) {
        const m = /^\{\s*([a-zA-Z0-9_]+)/.exec(value.slice(i));
        if (m) names.add(m[1]);
      }
      depth++;
    } else if (ch === "}") {
      depth = Math.max(0, depth - 1);
    }
  }
  // Rich-text tags such as <terms>…</terms>
  for (const m of value.matchAll(/<([a-zA-Z0-9_]+)>/g)) names.add(`<${m[1]}>`);
  return [...names].sort();
}

const flatEn = flatten(en as Json);
const flatSw = flatten(sw as Json);

describe("translations", () => {
  it("en and sw have exactly the same keys", () => {
    const enKeys = Object.keys(flatEn).sort();
    const swKeys = Object.keys(flatSw).sort();
    expect(swKeys.filter((k) => !(k in flatEn))).toEqual([]);
    expect(enKeys.filter((k) => !(k in flatSw))).toEqual([]);
  });

  it("every message uses the same placeholders in both languages", () => {
    const mismatches = Object.keys(flatEn)
      .filter((k) => k in flatSw)
      .filter((k) => placeholders(flatEn[k]).join() !== placeholders(flatSw[k]).join())
      .map((k) => `${k}: en=${placeholders(flatEn[k])} sw=${placeholders(flatSw[k])}`);
    expect(mismatches).toEqual([]);
  });

  it("no empty strings", () => {
    const empty = [...Object.entries(flatEn), ...Object.entries(flatSw)].filter(([, v]) => v === "").map(([k]) => k);
    expect(empty).toEqual([]);
  });
});
