import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  /** Render the title as h1 (page heroes) instead of h2 */
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  tone?: "default" | "band";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Heading = "h2",
  id,
  className,
  tone = "default",
}: SectionHeadingProps) {
  const onBand = tone === "band";
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase",
            onBand ? "text-gold" : "text-gold-text",
          )}
        >
          <span aria-hidden="true" className={cn("h-px w-6", onBand ? "bg-gold" : "bg-gold-text")} />
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={id}
        className={cn(
          "font-bold",
          Heading === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl",
          onBand ? "text-band-foreground" : "text-foreground",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className={cn("mt-4 text-lg leading-relaxed", onBand ? "text-band-foreground/85" : "text-muted-foreground")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
