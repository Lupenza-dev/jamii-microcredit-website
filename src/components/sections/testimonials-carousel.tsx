"use client";

import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { testimonials, testimonialsArePlaceholders } from "@/data/testimonials";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function TestimonialsCarousel() {
  const t = useTranslations("testimonials");
  const reduce = useReducedMotion();
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  // Autoplay with pause on hover/focus; disabled for reduced motion.
  const plugins = useMemo(
    () => (reduce ? [] : [Autoplay({ delay: 6000, stopOnInteraction: false, stopOnMouseEnter: true, stopOnFocusIn: true })]),
    [reduce],
  );

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setSelected(api.selectedScrollSnap());
      setSnapCount(api.scrollSnapList().length);
    };
    const frame = requestAnimationFrame(update);
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      cancelAnimationFrame(frame);
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <div>
      <Carousel setApi={setApi} opts={{ align: "start", loop: true }} plugins={plugins} aria-label={t("title")}>
        <CarouselContent className="-ml-4 py-2">
          {testimonials.map((item, i) => (
            <CarouselItem
              key={item.id}
              className="basis-full pl-4 md:basis-1/2 lg:basis-1/3"
              aria-label={`${i + 1} / ${testimonials.length}`}
            >
              <figure className="relative flex h-full flex-col rounded-2xl border bg-card p-6 shadow-soft dark:shadow-none">
                {testimonialsArePlaceholders ? (
                  <span className="absolute top-4 right-4 rounded-full bg-muted px-2 py-0.5 text-[0.65rem] font-bold tracking-wide text-muted-foreground uppercase">
                    {t("sampleBadge")}
                  </span>
                ) : null}
                <Quote className="size-8 text-gold" aria-hidden="true" />
                <div className="mt-3 flex gap-0.5" role="img" aria-label={t("rating", { rating: item.rating })}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star
                      key={s}
                      aria-hidden="true"
                      className={cn("size-4", s < item.rating ? "fill-gold text-gold" : "text-muted-foreground/40")}
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-foreground/90">
                  <p>“{t(`items.${item.id}.quote`)}”</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t pt-5">
                  <Avatar className="size-11">
                    <AvatarFallback className="bg-secondary font-bold text-primary">{initials(item.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {t(`items.${item.id}.occupation`)} · {item.location}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="mt-8 flex items-center justify-center gap-4">
        <Button variant="outline" size="icon" className="rounded-full" onClick={() => api?.scrollPrev()} aria-label={t("previous")}>
          <ChevronLeft aria-hidden="true" />
        </Button>
        <div className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: snapCount }, (_, i) => (
            <span
              key={i}
              className={cn("h-2 rounded-full transition-all", i === selected ? "w-6 bg-primary" : "w-2 bg-muted-foreground/30")}
            />
          ))}
        </div>
        <Button variant="outline" size="icon" className="rounded-full" onClick={() => api?.scrollNext()} aria-label={t("next")}>
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
