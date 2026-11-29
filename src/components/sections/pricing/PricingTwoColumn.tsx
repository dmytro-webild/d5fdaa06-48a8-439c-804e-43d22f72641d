import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkle, Check, ArrowRight, ShieldCheck, Info, Percent } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PricingTwoColumnProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  monthlyPrice?: string;
  monthlyPeriod?: string;
  monthlyNote?: string;
  upfrontPrice?: string;
  upfrontPeriod?: string;
  upfrontSavings?: string;
  upfrontNote?: string;
  price?: string;
  pricePeriod?: string;
  managementFeeLabel?: string;
  ctaText?: string;
  ctaHref?: string;
  adSpendNotice?: string;
  inclusionsTitle?: string;
  inclusions?: string[];
  guaranteeTitle?: string;
  guaranteeText?: string;
  className?: string;
};

const DEFAULT_INCLUSIONS = [
  "Facebook & Instagram ad management",
  "Ad creative development and testing",
  "Lead generation and qualification",
  "Leads delivered directly to clients",
  "Ongoing campaign optimization",
  "Performance tracking and reporting"
];

export default function PricingTwoColumn({
  tag = "Transparent Pricing",
  title = "Flexible management pricing with guaranteed performance.",
  mutedTitle = "with guaranteed performance.",
  description = "Choose our standard $750 monthly rate or save 30% with our six-month upfront plan ($3,150). No hidden fees, setup costs, or long-term commitments.",
  monthlyPrice = "$750",
  monthlyPeriod = "/ month",
  monthlyNote = "Standard rate • Billed month-to-month",
  upfrontPrice = "$3,150",
  upfrontPeriod = "/ 6 months",
  upfrontSavings = "Save $1,350",
  upfrontNote = "$525/mo equivalent • Billed upfront",
  price,
  pricePeriod,
  managementFeeLabel = "Management Fee Options",
  ctaText = "Book a Free Strategy Call",
  ctaHref = "#contact",
  adSpendNotice = "Advertising spend is separate from the management fee.",
  inclusionsTitle = "Everything included in your package",
  inclusions = DEFAULT_INCLUSIONS,
  guaranteeTitle = "Our Lead Guarantee",
  guaranteeText = "15 Qualified Roofing Leads Per Month, or We Work for Free Until We Deliver.",
  className
}: PricingTwoColumnProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "upfront">("monthly");

  const activeMonthlyPrice = price || monthlyPrice;
  const activeMonthlyPeriod = pricePeriod || monthlyPeriod;

  const follow = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay }
  });

  const isUpfront = selectedPlan === "upfront";

  return (
    <section aria-label={title} id="pricing" className={cn("py-[var(--section-space)] text-foreground relative overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="max-w-3xl">
          {tag && (
            <motion.div {...follow(0)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-foreground/85">
              <Sparkle aria-hidden="true" size={12} fill="currentColor" />
              <p className="text-[length:var(--text-small)] font-medium">{tag}</p>
            </motion.div>
          )}
          <MutedAccentTitle
            text={title}
            muted={mutedTitle}
            as="h2"
            className="mt-5 text-[length:var(--text-h1)] [overflow-wrap:anywhere]"
          />
          {description && (
            <motion.p {...follow(0.12)} className="mt-4 text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
              {description}
            </motion.p>
          )}
        </div>

        {/* Two Column Layout Grid */}
        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Management Fee & Payment Choices */}
          <motion.div
            {...follow(0.18)}
            className="lg:col-span-5 flex flex-col justify-between kit-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border bg-card relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-border/60">
                <span className="text-[length:var(--text-label)] uppercase tracking-wider font-semibold text-primary">
                  {managementFeeLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-0.5 text-[length:var(--text-label)] font-medium text-primary">
                  <Percent size={12} />
                  Save 30% Upfront
                </span>
              </div>

              {/* Main Displayed Price */}
              <div className="mt-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-[clamp(2.75rem,5vw,4.25rem)] font-semibold tracking-tight text-foreground leading-none">
                    {isUpfront ? upfrontPrice : activeMonthlyPrice}
                  </span>
                  <span className="text-[length:var(--text-body-lg)] font-medium text-muted-foreground">
                    {isUpfront ? upfrontPeriod : activeMonthlyPeriod}
                  </span>
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  {isUpfront ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-primary/20 text-primary px-2.5 py-1 text-xs font-semibold">
                      {upfrontSavings}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-md bg-white/5 text-muted-foreground px-2.5 py-1 text-xs font-medium">
                      Standard Monthly Rate
                    </span>
                  )}
                  <span className="text-[length:var(--text-small)] text-muted-foreground">
                    {isUpfront ? upfrontNote : monthlyNote}
                  </span>
                </div>
              </div>

              {/* Plan Choice Selector Cards */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Monthly Card (First) */}
                <button
                  type="button"
                  onClick={() => setSelectedPlan("monthly")}
                  className={cn(
                    "text-left p-3.5 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between",
                    !isUpfront
                      ? "border-primary bg-primary/10 ring-1 ring-primary/30 shadow-xs"
                      : "border-border bg-card/60 hover:border-border/80 hover:bg-white/5 opacity-80"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[length:var(--text-small)] font-semibold text-foreground">
                        Monthly Billing
                      </span>
                    </div>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-[length:var(--text-h3)] font-semibold text-foreground">{activeMonthlyPrice}</span>
                      <span className="text-[11px] text-muted-foreground">{activeMonthlyPeriod}</span>
                    </div>
                  </div>
                  <p className="mt-2 text-[11px] text-muted-foreground leading-tight">
                    Flexible month-to-month
                  </p>
                </button>

                {/* 6-Month Upfront Card (Second) */}
                <button
                  type="button"
                  onClick={() => setSelectedPlan("upfront")}
                  className={cn(
                    "text-left p-3.5 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between",
                    isUpfront
                      ? "border-primary bg-primary/10 ring-1 ring-primary/30 shadow-xs"
                      : "border-border bg-card/60 hover:border-border/80 hover:bg-white/5 opacity-80"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[length:var(--text-small)] font-semibold text-foreground">
                        6 Months Upfront
                      </span>
                      <span className="shrink-0 rounded-full bg-primary text-primary-foreground text-[10px] font-bold px-1.5 py-0.5">
                        -30%
                      </span>
                    </div>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-[length:var(--text-h3)] font-semibold text-foreground">{upfrontPrice}</span>
                      <span className="text-[11px] text-muted-foreground">/ 6 mo</span>
                    </div>
                  </div>
                  <p className="mt-2 text-[11px] text-muted-foreground leading-tight">
                    $525/mo • Save $1,350
                  </p>
                </button>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border flex flex-col gap-5">
              <div>
                <a
                  href={ctaHref}
                  className="btn-primary w-full flex items-center justify-center gap-2 text-center text-[length:var(--text-body)] font-medium py-3 rounded-[var(--radius-button)] shadow-sm hover:opacity-95 transition-all"
                >
                  <span>{ctaText}</span>
                  <ArrowRight size={16} />
                </a>
              </div>

              {/* Ad Spend Notice */}
              <div className="flex items-start gap-3 rounded-lg bg-white/5 p-3.5 border border-white/10">
                <Info size={18} className="text-muted-foreground shrink-0 mt-0.5" />
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-snug">
                  {adSpendNotice}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Inclusions & Guarantee */}
          <motion.div
            {...follow(0.24)}
            className="lg:col-span-7 flex flex-col justify-between kit-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border bg-card"
          >
            <div>
              <h3 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight">
                {inclusionsTitle}
              </h3>

              {/* Inclusions List */}
              <ul className="mt-6 grid gap-4 sm:grid-cols-1 md:grid-cols-2">
                {inclusions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check size={13} strokeWidth={2.5} />
                    </div>
                    <span className="text-[length:var(--text-body)] text-foreground/90 font-medium leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prominent Performance Guarantee Banner */}
            <div className="mt-8 rounded-xl border border-primary/30 bg-primary/10 p-5 md:p-6 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                  <ShieldCheck size={26} strokeWidth={2} />
                </div>
                <div className="space-y-1">
                  <p className="text-[length:var(--text-label)] uppercase tracking-wider font-semibold text-primary">
                    {guaranteeTitle}
                  </p>
                  <p className="text-[length:var(--text-body-lg)] font-semibold text-foreground leading-snug">
                    {guaranteeText}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
