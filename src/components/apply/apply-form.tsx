"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Check, Loader2, Lock, Pencil } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Controller, useForm, useWatch, type FieldError, type FieldErrors, type FieldPath } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { FormError } from "@/components/shared/field-error";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { getLoanByKey, loans, type LoanKey } from "@/data/loans";
import { tanzaniaRegions } from "@/data/regions";
import { Link } from "@/i18n/navigation";
import { submitApplication } from "@/lib/actions";
import { formatNumber, formatTZS } from "@/lib/format";
import { calculateLoan, clamp } from "@/lib/loan-calculator";
import { cn } from "@/lib/utils";
import { applySchema, applyStepFields, workFieldsByType, type ApplyInput } from "@/lib/validations";
import { ApplySuccess } from "./apply-success";

const STEPS = ["loan", "personal", "work", "review"] as const;
type Step = (typeof STEPS)[number];

type FieldName = FieldPath<ApplyInput>;

/** Per-loan-type schema for step 3 (conditionally required fields). */
const amount = z.number({ error: "required" }).positive("positive");
const text = z.string({ error: "required" }).trim().min(1, "required");
const workSchemas: Record<LoanKey, z.ZodType> = {
  salary: z.object({ employer: text, monthlySalary: amount }),
  group: z.object({ groupName: text, memberCount: z.number({ error: "required" }).int().min(5, "memberCount") }),
  business: z.object({ businessType: text, monthlyRevenue: amount }),
  asset: z.object({ assetDescription: text, assetPrice: amount }),
};

function generateReference(): string {
  const d = new Date();
  const date = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const rand = Array.from(bytes, (b) => b.toString(36).toUpperCase().padStart(2, "0")).join("").slice(0, 5);
  return `JMC-${date}-${rand}`;
}

function readPrefill(params: URLSearchParams) {
  const type = getLoanByKey(params.get("type") ?? "")?.key;
  const amountRaw = Number(params.get("amount"));
  const termRaw = Number(params.get("term"));
  return {
    loanType: type,
    amount: Number.isFinite(amountRaw) && amountRaw > 0 ? clamp(Math.round(amountRaw), siteConfig.minLoan, siteConfig.maxLoan) : undefined,
    term:
      Number.isFinite(termRaw) && termRaw > 0
        ? clamp(Math.round(termRaw), siteConfig.minTermMonths, siteConfig.maxTermMonths)
        : undefined,
  };
}

export function ApplyForm() {
  const t = useTranslations("apply");
  const tl = useTranslations("loans.items");
  const locale = useLocale();
  const searchParams = useSearchParams();
  const base = useId();
  const id = (name: string) => `${base}-${name}`;
  const topRef = useRef<HTMLDivElement>(null);

  const [stepIndex, setStepIndex] = useState(0);
  const [result, setResult] = useState<{ reference: string; name: string } | null>(null);
  const step: Step = STEPS[stepIndex];

  const prefill = readPrefill(searchParams);

  const form = useForm<ApplyInput>({
    resolver: zodResolver(applySchema),
    mode: "onTouched",
    shouldFocusError: true,
    defaultValues: {
      // Cast: loanType starts empty until chosen; zod enforces it on validation.
      loanType: prefill.loanType as LoanKey,
      amount: prefill.amount ?? (undefined as unknown as number),
      term: prefill.term ?? 12,
      purpose: "",
      fullName: "",
      phone: "",
      email: "",
      nida: "",
      region: "",
      district: "",
      consentTerms: false,
      consentContact: false,
      website: "",
    },
  });

  const {
    register,
    control,
    handleSubmit,
    trigger,
    getValues,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = form;

  const loanType = useWatch({ control, name: "loanType" });

  function scrollToTop() {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function validateStep(s: Step): Promise<boolean> {
    if (s === "work") {
      const type = getValues("loanType");
      const fields = workFieldsByType[type];
      clearErrors(applyStepFields.work as unknown as FieldName[]);
      const values = Object.fromEntries(fields.map((f) => [f, getValues(f)]));
      const parsed = workSchemas[type].safeParse(values);
      if (parsed.success) return true;
      // Focus the first invalid field (in visual order), not the last one set.
      parsed.error.issues.forEach((issue, i) => {
        const name = issue.path[0] as FieldName;
        setError(name, { type: "manual", message: issue.message }, { shouldFocus: i === 0 });
      });
      return false;
    }
    return trigger(applyStepFields[s] as unknown as FieldName[], { shouldFocus: true });
  }

  async function next() {
    const ok = await validateStep(step);
    if (!ok) {
      toast.error(t("toast.fixErrors"));
      return;
    }
    setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
    scrollToTop();
  }

  function back() {
    setStepIndex((i) => Math.max(i - 1, 0));
    scrollToTop();
  }

  function goTo(s: Step) {
    setStepIndex(STEPS.indexOf(s));
    scrollToTop();
  }

  async function onValid(values: ApplyInput) {
    const reference = generateReference();
    try {
      const res = await submitApplication(values, reference);
      if (!res.ok) throw new Error(res.error);
      toast.success(t("toast.success"));
      setResult({ reference, name: values.fullName.split(" ")[0] ?? values.fullName });
      scrollToTop();
    } catch {
      toast.error(t("toast.error"));
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    // Built inside the event handler so refs are only read outside render.
    return handleSubmit(onValid, () => toast.error(t("toast.fixErrors")))(e);
  }

  if (result) {
    return (
      <div ref={topRef} className="scroll-mt-28">
        <ApplySuccess reference={result.reference} name={result.name} />
      </div>
    );
  }

  const describedBy = (name: string, hint?: boolean) =>
    [hint ? id(`${name}-hint`) : null, errors[name as keyof ApplyInput] ? id(`${name}-error`) : null].filter(Boolean).join(" ") ||
    undefined;

  const numberInput = (name: Extract<FieldName, "amount" | "monthlySalary" | "monthlyRevenue" | "assetPrice" | "memberCount" | "term">, opts?: { currency?: boolean }) => (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="relative">
          {opts?.currency ? (
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs font-semibold text-muted-foreground">TZS</span>
          ) : null}
          <Input
            id={id(name)}
            inputMode="numeric"
            autoComplete="off"
            className={cn(opts?.currency && "pl-12", "tabular-nums")}
            aria-invalid={!!errors[name]}
            aria-describedby={describedBy(name)}
            name={field.name}
            ref={field.ref}
            onBlur={field.onBlur}
            value={typeof field.value === "number" && !Number.isNaN(field.value) ? formatNumber(field.value, locale) : ""}
            onChange={(e) => {
              const digits = e.target.value.replace(/[^\d]/g, "");
              field.onChange(digits === "" ? undefined : Number(digits));
            }}
          />
        </div>
      )}
    />
  );

  const values = getValues();
  const estimate =
    step === "review" && values.amount && values.term
      ? calculateLoan({
          principal: values.amount,
          monthlyRate: siteConfig.interestRateMonthly,
          months: values.term,
          method: siteConfig.interestMethod,
        }).monthlyInstallment
      : 0;

  return (
    <div ref={topRef} className="scroll-mt-28">
      {/* Progress */}
      <div className="mb-8">
        <p className="mb-3 text-sm font-semibold text-muted-foreground" aria-live="polite">
          {t("progress", { current: stepIndex + 1, total: STEPS.length })}: <span className="text-foreground">{t(`steps.${step}`)}</span>
        </p>
        <div
          className="h-2 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={stepIndex + 1}
          aria-label={t("progress", { current: stepIndex + 1, total: STEPS.length })}
        >
          <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }} />
        </div>
        <ol className="mt-4 hidden grid-cols-4 gap-2 sm:grid">
          {STEPS.map((s, i) => (
            <li key={s} className="flex items-center gap-2 text-sm" aria-current={i === stepIndex ? "step" : undefined}>
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  i < stepIndex && "bg-primary text-primary-foreground",
                  i === stepIndex && "bg-gold text-gold-foreground",
                  i > stepIndex && "bg-muted text-muted-foreground",
                )}
              >
                {i < stepIndex ? <Check className="size-4" aria-hidden="true" /> : i + 1}
              </span>
              <span className={cn("font-medium", i === stepIndex ? "text-foreground" : "text-muted-foreground")}>{t(`steps.${s}`)}</span>
            </li>
          ))}
        </ol>
      </div>

      <form onSubmit={onSubmit} noValidate className="rounded-3xl border bg-card p-6 shadow-soft sm:p-8 dark:shadow-none">
        {/* Honeypot */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor={id("website")}>{t("fields.honeypot")}</label>
          <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        {step === "loan" ? (
          <fieldset className="grid gap-6">
            <legend className="mb-6 text-2xl font-bold">{t("steps.loan")}</legend>
            <FieldWrap baseId={base} errors={errors} name="loanType" label={t("fields.loanType")}>
              <Controller
                control={control}
                name="loanType"
                render={({ field }) => (
                  <Select value={field.value ?? ""} onValueChange={(v) => field.onChange(v)}>
                    <SelectTrigger
                      id={id("loanType")}
                      ref={field.ref}
                      onBlur={field.onBlur}
                      className="w-full"
                      aria-invalid={!!errors.loanType}
                      aria-describedby={describedBy("loanType")}
                    >
                      <SelectValue placeholder={t("fields.loanTypePlaceholder")} />
                    </SelectTrigger>
                    <SelectContent>
                      {loans.map((l) => (
                        <SelectItem key={l.key} value={l.key}>
                          {tl(`${l.key}.title`)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </FieldWrap>
            <div className="grid gap-6 sm:grid-cols-2">
              <FieldWrap baseId={base} errors={errors} name="amount" label={t("fields.amount")}>
                {numberInput("amount", { currency: true })}
              </FieldWrap>
              <FieldWrap baseId={base} errors={errors} name="term" label={t("fields.term")}>
                {numberInput("term")}
              </FieldWrap>
            </div>
            <FieldWrap baseId={base} errors={errors} name="purpose" label={t("fields.purpose")}>
              <Textarea
                id={id("purpose")}
                rows={3}
                placeholder={t("fields.purposePlaceholder")}
                aria-invalid={!!errors.purpose}
                aria-describedby={describedBy("purpose")}
                {...register("purpose")}
              />
            </FieldWrap>
          </fieldset>
        ) : null}

        {step === "personal" ? (
          <fieldset className="grid gap-6">
            <legend className="mb-6 text-2xl font-bold">{t("steps.personal")}</legend>
            <FieldWrap baseId={base} errors={errors} name="fullName" label={t("fields.fullName")}>
              <Input id={id("fullName")} autoComplete="name" aria-invalid={!!errors.fullName} aria-describedby={describedBy("fullName")} {...register("fullName")} />
            </FieldWrap>
            <div className="grid gap-6 sm:grid-cols-2">
              <FieldWrap baseId={base} errors={errors} name="phone" label={t("fields.phone")} hint={t("fields.phoneHint")}>
                <Input
                  id={id("phone")}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-invalid={!!errors.phone}
                  aria-describedby={describedBy("phone", true)}
                  {...register("phone")}
                />
              </FieldWrap>
              <FieldWrap baseId={base} errors={errors} name="email" label={t("fields.email")}>
                <Input id={id("email")} type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={describedBy("email")} {...register("email")} />
              </FieldWrap>
            </div>
            <FieldWrap baseId={base} errors={errors} name="nida" label={t("fields.nida")} hint={t("fields.nidaHint")}>
              <Input id={id("nida")} inputMode="numeric" autoComplete="off" aria-invalid={!!errors.nida} aria-describedby={describedBy("nida", true)} {...register("nida")} />
            </FieldWrap>
            <div className="grid gap-6 sm:grid-cols-2">
              <FieldWrap baseId={base} errors={errors} name="region" label={t("fields.region")}>
                <Controller
                  control={control}
                  name="region"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger
                        id={id("region")}
                        ref={field.ref}
                        onBlur={field.onBlur}
                        className="w-full"
                        aria-invalid={!!errors.region}
                        aria-describedby={describedBy("region")}
                      >
                        <SelectValue placeholder={t("fields.regionPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent className="max-h-72">
                        {tanzaniaRegions.map((r) => (
                          <SelectItem key={r} value={r}>
                            {r}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </FieldWrap>
              <FieldWrap baseId={base} errors={errors} name="district" label={t("fields.district")}>
                <Input id={id("district")} autoComplete="address-level2" aria-invalid={!!errors.district} aria-describedby={describedBy("district")} {...register("district")} />
              </FieldWrap>
            </div>
          </fieldset>
        ) : null}

        {step === "work" ? (
          <fieldset className="grid gap-6">
            <legend className="mb-6 text-2xl font-bold">{t(`workTitle.${loanType}`)}</legend>
            {loanType === "salary" ? (
              <>
                <FieldWrap baseId={base} errors={errors} name="employer" label={t("fields.employer")}>
                  <Input id={id("employer")} autoComplete="organization" aria-invalid={!!errors.employer} aria-describedby={describedBy("employer")} {...register("employer")} />
                </FieldWrap>
                <FieldWrap baseId={base} errors={errors} name="monthlySalary" label={t("fields.monthlySalary")}>
                  {numberInput("monthlySalary", { currency: true })}
                </FieldWrap>
              </>
            ) : null}
            {loanType === "group" ? (
              <>
                <FieldWrap baseId={base} errors={errors} name="groupName" label={t("fields.groupName")}>
                  <Input id={id("groupName")} aria-invalid={!!errors.groupName} aria-describedby={describedBy("groupName")} {...register("groupName")} />
                </FieldWrap>
                <FieldWrap baseId={base} errors={errors} name="memberCount" label={t("fields.memberCount")}>
                  {numberInput("memberCount")}
                </FieldWrap>
              </>
            ) : null}
            {loanType === "business" ? (
              <>
                <FieldWrap baseId={base} errors={errors} name="businessType" label={t("fields.businessType")}>
                  <Input
                    id={id("businessType")}
                    placeholder={t("fields.businessTypePlaceholder")}
                    aria-invalid={!!errors.businessType}
                    aria-describedby={describedBy("businessType")}
                    {...register("businessType")}
                  />
                </FieldWrap>
                <FieldWrap baseId={base} errors={errors} name="monthlyRevenue" label={t("fields.monthlyRevenue")}>
                  {numberInput("monthlyRevenue", { currency: true })}
                </FieldWrap>
              </>
            ) : null}
            {loanType === "asset" ? (
              <>
                <FieldWrap baseId={base} errors={errors} name="assetDescription" label={t("fields.assetDescription")}>
                  <Input
                    id={id("assetDescription")}
                    placeholder={t("fields.assetDescriptionPlaceholder")}
                    aria-invalid={!!errors.assetDescription}
                    aria-describedby={describedBy("assetDescription")}
                    {...register("assetDescription")}
                  />
                </FieldWrap>
                <FieldWrap baseId={base} errors={errors} name="assetPrice" label={t("fields.assetPrice")}>
                  {numberInput("assetPrice", { currency: true })}
                </FieldWrap>
              </>
            ) : null}
          </fieldset>
        ) : null}

        {step === "review" ? (
          <fieldset className="grid gap-6">
            <legend className="mb-2 text-2xl font-bold">{t("reviewTitle")}</legend>
            <p className="text-muted-foreground">{t("reviewText")}</p>

            <ReviewBlock title={t("steps.loan")} onEdit={() => goTo("loan")} editLabel={t("edit")}>
              <ReviewRow label={t("fields.loanType")} value={values.loanType ? tl(`${values.loanType}.title`) : ""} />
              <ReviewRow label={t("fields.amount")} value={values.amount ? formatTZS(values.amount, locale) : ""} />
              <ReviewRow label={t("fields.term")} value={String(values.term ?? "")} />
              <ReviewRow label={t("fields.purpose")} value={values.purpose} />
            </ReviewBlock>
            <ReviewBlock title={t("steps.personal")} onEdit={() => goTo("personal")} editLabel={t("edit")}>
              <ReviewRow label={t("fields.fullName")} value={values.fullName} />
              <ReviewRow label={t("fields.phone")} value={values.phone} />
              <ReviewRow label={t("fields.email")} value={values.email || t("notProvided")} />
              <ReviewRow label={t("fields.nida")} value={values.nida || t("notProvided")} />
              <ReviewRow label={t("fields.region")} value={`${values.district}, ${values.region}`} />
            </ReviewBlock>
            <ReviewBlock title={t(`workTitle.${values.loanType}`)} onEdit={() => goTo("work")} editLabel={t("edit")}>
              {values.loanType === "salary" ? (
                <>
                  <ReviewRow label={t("fields.employer")} value={values.employer ?? ""} />
                  <ReviewRow label={t("fields.monthlySalary")} value={values.monthlySalary ? formatTZS(values.monthlySalary, locale) : ""} />
                </>
              ) : null}
              {values.loanType === "group" ? (
                <>
                  <ReviewRow label={t("fields.groupName")} value={values.groupName ?? ""} />
                  <ReviewRow label={t("fields.memberCount")} value={String(values.memberCount ?? "")} />
                </>
              ) : null}
              {values.loanType === "business" ? (
                <>
                  <ReviewRow label={t("fields.businessType")} value={values.businessType ?? ""} />
                  <ReviewRow label={t("fields.monthlyRevenue")} value={values.monthlyRevenue ? formatTZS(values.monthlyRevenue, locale) : ""} />
                </>
              ) : null}
              {values.loanType === "asset" ? (
                <>
                  <ReviewRow label={t("fields.assetDescription")} value={values.assetDescription ?? ""} />
                  <ReviewRow label={t("fields.assetPrice")} value={values.assetPrice ? formatTZS(values.assetPrice, locale) : ""} />
                </>
              ) : null}
            </ReviewBlock>

            {estimate > 0 ? (
              <div className="flex items-center justify-between gap-4 rounded-2xl bg-band p-5 text-band-foreground">
                <span className="text-sm text-band-foreground/85">{t("estimate")}</span>
                <span className="font-heading text-2xl font-extrabold">{formatTZS(estimate, locale)}</span>
              </div>
            ) : null}

            <div className="flex flex-col gap-4 rounded-2xl border p-5">
              <ConsentField
                id={id("consentTerms")}
                invalid={!!errors.consentTerms}
                error={<FormError error={errors.consentTerms} id={id("consentTerms-error")} />}
                control={
                  <Controller
                    control={control}
                    name="consentTerms"
                    render={({ field }) => (
                      <Checkbox
                        id={id("consentTerms")}
                        ref={field.ref}
                        checked={field.value}
                        onCheckedChange={(v) => field.onChange(v === true)}
                        aria-invalid={!!errors.consentTerms}
                        aria-describedby={errors.consentTerms ? id("consentTerms-error") : undefined}
                        className="mt-0.5 size-5"
                      />
                    )}
                  />
                }
              >
                {t.rich("fields.consentTerms", {
                  terms: (chunks) => (
                    <Link href="/terms" target="_blank" className="font-semibold text-primary underline">
                      {chunks}
                    </Link>
                  ),
                  privacy: (chunks) => (
                    <Link href="/privacy" target="_blank" className="font-semibold text-primary underline">
                      {chunks}
                    </Link>
                  ),
                })}
              </ConsentField>
              <ConsentField
                id={id("consentContact")}
                invalid={!!errors.consentContact}
                error={<FormError error={errors.consentContact} id={id("consentContact-error")} />}
                control={
                  <Controller
                    control={control}
                    name="consentContact"
                    render={({ field }) => (
                      <Checkbox
                        id={id("consentContact")}
                        ref={field.ref}
                        checked={field.value}
                        onCheckedChange={(v) => field.onChange(v === true)}
                        aria-invalid={!!errors.consentContact}
                        aria-describedby={errors.consentContact ? id("consentContact-error") : undefined}
                        className="mt-0.5 size-5"
                      />
                    )}
                  />
                }
              >
                {t("fields.consentContact")}
              </ConsentField>
            </div>
          </fieldset>
        ) : null}

        {/* Navigation */}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          {stepIndex > 0 ? (
            <Button type="button" variant="outline" size="lg" onClick={back}>
              <ArrowLeft aria-hidden="true" />
              {t("back")}
            </Button>
          ) : (
            <span />
          )}
          {step !== "review" ? (
            <Button type="button" size="lg" onClick={next}>
              {t("next")}
              <ArrowRight aria-hidden="true" />
            </Button>
          ) : (
            <Button type="submit" size="lg" variant="gold" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Check aria-hidden="true" />}
              {isSubmitting ? t("submitting") : t("submit")}
            </Button>
          )}
        </div>
        <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
          <Lock className="size-3.5 shrink-0" aria-hidden="true" />
          {t("secure")}
        </p>
      </form>
    </div>
  );
}

/** Label + control + hint + translated error, wired up for a11y. */
function FieldWrap({
  baseId,
  errors,
  name,
  label,
  hint,
  children,
}: {
  baseId: string;
  errors: FieldErrors<ApplyInput>;
  name: FieldName;
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  const error = errors[name as keyof ApplyInput] as FieldError | undefined;
  return (
    <Field data-invalid={!!error || undefined}>
      <FieldLabel htmlFor={`${baseId}-${name}`}>{label}</FieldLabel>
      {children}
      {hint ? <FieldDescription id={`${baseId}-${name}-hint`}>{hint}</FieldDescription> : null}
      <FormError error={error} id={`${baseId}-${name}-error`} />
    </Field>
  );
}

function ReviewBlock({ title, onEdit, editLabel, children }: { title: string; onEdit: () => void; editLabel: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border bg-muted/40 p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="font-bold">{title}</h3>
        <Button type="button" variant="ghost" size="sm" onClick={onEdit}>
          <Pencil aria-hidden="true" />
          {editLabel}
          <span className="sr-only">: {title}</span>
        </Button>
      </div>
      <dl className="grid gap-2 text-sm">{children}</dl>
    </section>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[200px_1fr]">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium break-words">{value}</dd>
    </div>
  );
}

function ConsentField({
  id,
  invalid,
  control,
  error,
  children,
}: {
  id: string;
  invalid: boolean;
  control: ReactNode;
  error: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-start gap-3">
        {control}
        <label htmlFor={id} className={cn("text-sm leading-relaxed", invalid && "text-destructive")}>
          {children}
        </label>
      </div>
      <div className="mt-1 pl-8">{error}</div>
    </div>
  );
}
