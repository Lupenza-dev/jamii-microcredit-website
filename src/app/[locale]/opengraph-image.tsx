import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { monthlyRate } from "@/lib/format";

export const alt = "Jamii Microcredit";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #17624a 0%, #0e3a2c 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 999,
              border: "8px solid white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 800,
              color: "#e2b04a",
            }}
          >
            J
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: 2 }}>JAMII</span>
            <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: 6, color: "#e2b04a" }}>MICROCREDIT</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 60, fontWeight: 800, lineHeight: 1.1, maxWidth: 1000 }}>{t("title")}</div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            background: "#e2b04a",
            color: "#1c1407",
            borderRadius: 999,
            padding: "14px 28px",
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          {t("rateBadge", { rate: monthlyRate(locale) })}
        </div>
      </div>
    ),
    { ...size },
  );
}
