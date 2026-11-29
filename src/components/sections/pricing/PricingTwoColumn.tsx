import { motion, useReducedMotion } from "motion/react";
import { Sparkle, Check, ArrowRight, ShieldCheck, Info, Zap } from "lucide-react";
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
  "Leads delivered directly to you",
  "Ongoing campaign optimization",
  "Performance tracking and reporting"
];

export default function PricingTwoColumn({
  tag = "Transparent Pricing",
  title = "Flexible management plans with guaranteed performance.",
  mutedTitle = "with guaranteed performance.",
  description = "No hidden fees, setup costs, or long-term commitments. Choose the plan that best fits your business goals.",
  monthlyPrice = "$750",
  monthlyPeriod = "/ month",
  monthlyNote = "Billed monthly • Flexible rate",
  upfrontPrice = "$3,150",
  upfrontPeriod = "/ 6 months",
  upfrontSavings = "Save $1,350 (30% off)",
  upfrontNote = "$525/mo equivalent • Billed upfront",
  price,
  pricePeriod,
  ctaText = "Book a Free Strategy Call",
  ctaHref = "https://calendly.com/lumlidigital-info/15",
  adSpendNotice = "Advertising spend is separate from the management fee.",
  inclusions = DEFAULT_INCLUSIONS,
  guaranteeTitle = "Our Lead Guarantee",
  guaranteeText = "15 Qualified Roofing Leads Per Month, or We Work for Free Until We Deliver.",
  className
}: PricingTwoColumnProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  const activeMonthlyPrice = price || monthlyPrice;
  const activeMonthlyPeriod = pricePeriod || monthlyPeriod;

  const follow = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay }
  });

  return (
    <section aria-label={title} id="pricing" className={cn("py-[var(--section-space)] text-foreground relative overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center">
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
            <motion.p {...follow(0.12)} className="mt-4 text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground mx-auto max-w-2xl">
              {description}
            </motion.p>
          )}
        </div>

        {/* Two Separate Pricing Boxes Side-by-Side */}
        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-6 md:gap-8 md:grid-cols-2 max-w-5xl mx-auto items-stretch">
          
          {/* Card Box 1: Monthly Plan */}
          <motion.div
            {...follow(0.18)}
            className="kit-card flex flex-col justify-between p-7 md:p-8 rounded-[var(--radius-card)] border border-border bg-card/60 relative overflow-hidden transition-all hover:border-border/80"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[length:var(--text-h3)] font-semibold text-foreground tracking-tight">
                  Monthly Billing
                </span>
                <span className="inline-flex items-center rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-medium text-muted-foreground">
                  Flexible Rate
                </span>
              </div>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground">
                Pay month-to-month with complete flexibility and no long-term commitment.
              </p>

              {/* Price Display */}
              <div className="mt-6 pb-6 border-b border-border/60">
                <div className="flex items-baseline gap-2">
                  <span className="text-[clamp(2.5rem,4vw,3.5rem)] font-bold tracking-tight text-foreground leading-none">
                    {activeMonthlyPrice}
                  </span>
                  <span className="text-[length:var(--text-body-lg)] font-medium text-muted-foreground">
                    {activeMonthlyPeriod}
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground font-medium">
                  {monthlyNote}
                </p>
              </div>

              {/* Inclusions */}
              <div className="mt-6">
                <p className="text-[length:var(--text-label)] uppercase tracking-wider font-semibold text-foreground/80 mb-4">
                  What's included:
                </p>
                <ul className="space-y-3">
                  {inclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Check size={11} strokeWidth={3} />
                      </div>
                      <span className="text-[length:var(--text-body)] text-foreground/90 font-medium leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 pt-4">
              <a
                href={ctaHref}
                className="w-full flex items-center justify-center gap-2 text-center text-[length:var(--text-body)] font-medium py-3 px-4 rounded-[var(--radius-button)] border border-border bg-white/5 hover:bg-white/10 text-foreground transition-all"
              >
                <span>{ctaText}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

          {/* Card Box 2: 6-Month Upfront Plan (Featured) */}
          <motion.div
            {...follow(0.24)}
            className="kit-card flex flex-col justify-between p-7 md:p-8 rounded-[var(--radius-card)] border-2 border-primary/50 bg-card relative overflow-hidden shadow-xl shadow-primary/5"
          >
            {/* Savings Ribbon / Badge */}
            <div className="absolute top-0 right-0">
              <span className="inline-block bg-primary text-primary-foreground font-semibold text-[11px] uppercase tracking-wider px-3.5 py-1 rounded-bl-xl shadow-xs">
                Save 30% Upfront
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[length:var(--text-h3)] font-semibold text-foreground tracking-tight">
                  6-Month Upfront
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 text-primary border border-primary/30 px-2.5 py-0.5 text-xs font-semibold">
                  <Zap size={11} fill="currentColor" />
                  Best Value
                </span>
              </div>
              <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground">
                Lock in maximum savings by committing to 6 months of growth upfront.
              </p>

              {/* Price Display */}
              <div className="mt-6 pb-6 border-b border-border/60">
                <div className="flex items-baseline gap-2">
                  <span className="text-[clamp(2.5rem,4vw,3.5rem)] font-bold tracking-tight text-foreground leading-none">
                    {upfrontPrice}
                  </span>
                  <span className="text-[length:var(--text-body-lg)] font-medium text-muted-foreground">
                    {upfrontPeriod}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center rounded-md bg-primary/20 text-primary px-2 py-0.5 text-xs font-semibold">
                    {upfrontSavings}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {upfrontNote}
                  </span>
                </div>
              </div>

              {/* Inclusions */}
              <div className="mt-6">
                <p className="text-[length:var(--text-label)] uppercase tracking-wider font-semibold text-primary mb-4">
                  Everything in Monthly, plus:
                </p>
                <ul className="space-y-3">
                  {inclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check size={11} strokeWidth={3} />
                      </div>
                      <span className="text-[length:var(--text-body)] text-foreground/90 font-medium leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                  <li className="flex items-start gap-3 pt-1">
                    <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span className="text-[length:var(--text-body)] text-primary font-semibold leading-snug">
                      Save $1,350 vs. standard monthly billing
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 pt-4">
              <a
                href={ctaHref}
                className="btn-primary w-full flex items-center justify-center gap-2 text-center text-[length:var(--text-body)] font-semibold py-3 px-4 rounded-[var(--radius-button)] shadow-md hover:opacity-95 transition-all"
              >
                <span>{ctaText}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

        </div>

        {/* Bottom Banner: Guarantee & Ad Spend Info */}
        <motion.div
          {...follow(0.3)}
          className="mt-8 md:mt-10 max-w-5xl mx-auto rounded-[var(--radius-card)] border border-primary/30 bg-primary/10 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
              <ShieldCheck size={26} strokeWidth={2} />
            </div>
            <div>
              <p className="text-[length:var(--text-label)] uppercase tracking-wider font-semibold text-primary">
                {guaranteeTitle}
              </p>
              <p className="text-[length:var(--text-body-lg)] font-semibold text-foreground leading-snug mt-0.5">
                {guaranteeText}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 rounded-lg bg-background/50 border border-border/80 px-4 py-3 text-xs text-muted-foreground self-stretch md:self-auto justify-center">
            <Info size={16} className="shrink-0 text-primary" />
            <span>{adSpendNotice}</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

