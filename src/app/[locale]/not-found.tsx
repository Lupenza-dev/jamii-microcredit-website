import { Home } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section className="section">
      <div className="container-page flex max-w-xl flex-col items-center text-center">
        <p className="font-heading text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-4 text-3xl font-bold">{t("title")}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{t("text")}</p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/">
            <Home aria-hidden="true" />
            {t("home")}
          </Link>
        </Button>
      </div>
    </section>
  );
}
