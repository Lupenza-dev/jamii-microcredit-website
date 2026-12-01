"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormError } from "@/components/shared/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { loans } from "@/data/loans";
import { submitContact } from "@/lib/actions";
import { cn } from "@/lib/utils";
import { contactSchema, type ContactInput } from "@/lib/validations";

export function ContactForm({ className, compact = false }: { className?: string; compact?: boolean }) {
  const t = useTranslations("contactCta.form");
  const tl = useTranslations("loans.items");
  const tf = useTranslations("apply.fields");
  const base = useId();
  const id = (name: string) => `${base}-${name}`;
  const [done, setDone] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", interest: "general", message: "", website: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const res = await submitContact(values);
      if (!res.ok) throw new Error(res.error);
      toast.success(t("success"));
      setDone(true);
      reset();
    } catch {
      toast.error(t("error"));
    }
  });

  const describedBy = (name: keyof ContactInput) => (errors[name] ? id(`${name}-error`) : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className={cn("flex flex-col gap-4", className)}>
      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>{tf("honeypot")}</label>
        <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div className="flex flex-col gap-2">
          <Label htmlFor={id("name")}>{t("name")}</Label>
          <Input
            id={id("name")}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            {...register("name")}
          />
          <FormError error={errors.name} id={id("name-error")} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={id("phone")}>{t("phone")}</Label>
          <Input
            id={id("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={t("phonePlaceholder")}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            {...register("phone")}
          />
          <FormError error={errors.phone} id={id("phone-error")} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={id("interest")}>{t("interest")}</Label>
        <Controller
          control={control}
          name="interest"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id={id("interest")} className="w-full" aria-invalid={!!errors.interest}>
                <SelectValue placeholder={t("interestPlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">{t("general")}</SelectItem>
                {loans.map((l) => (
                  <SelectItem key={l.key} value={l.key}>
                    {tl(`${l.key}.title`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        <FormError error={errors.interest} id={id("interest-error")} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={id("message")}>{t("message")}</Label>
        <Textarea
          id={id("message")}
          rows={compact ? 3 : 4}
          placeholder={t("messagePlaceholder")}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          {...register("message")}
        />
        <FormError error={errors.message} id={id("message-error")} />
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto sm:self-start">
        {isSubmitting ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
        {isSubmitting ? t("sending") : t("submit")}
      </Button>
      <p aria-live="polite" className="sr-only">
        {done ? t("success") : ""}
      </p>
    </form>
  );
}
