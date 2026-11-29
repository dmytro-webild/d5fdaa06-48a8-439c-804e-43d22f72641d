import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  Sparkle,
  TrendingUp,
} from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type Button = { text: string; href: string };

type Dashboard = Record<string, unknown>;

type HeroFluidDashboardProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  variant?: "overview" | "board" | "chart";
  dashboard?: Dashboard;
  introDelay?: number;
  className?: string;
  statValue?: string;
  statLabel?: string;
};

export default function HeroFluidDashboard({
  tag = "Done-For-You Meta Ads • Exclusively for US Roofing Businesses",
  title = "15+ Qualified Roofing Leads Every Month.",
  mutedTitle = "Performance Guaranteed.",
  description = "We build and run targeted Facebook & Instagram ad campaigns that deliver exclusive homeowner enquiries straight to your sales team. No general marketing fluff — just predictable roofing jobs.",
  primaryButton = { text: "Book a Free Strategy Call", href: "#contact" },
  secondaryButton = { text: "See How It Works", href: "#process" },
  introDelay = 0,
  className = "",
  statValue = "480+",
  statLabel = "Qualified leads generated for clients this month",
}: HeroFluidDashboardProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  const rise = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: base * 0.9, ease, delay: introDelay + 0.1 + i * 0.06 },
  });

  const trustPoints = [
    "Exclusively US Roofing Contractors",
    "15 Qualified Lead Minimum",
    "Meta Ad Specialists (FB & IG)",
    "No Long-Term Contracts",
  ];

  return (
    <section
      aria-label="Hero"
      className={`relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-background ${className}`}
    >
      {/* Faint green square grid background pattern */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden select-none z-0"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(to right, var(--accent) 1px, transparent 1px), linear-gradient(to bottom, var(--accent) 1px, transparent 1px)`,
            backgroundSize: "44px 44px",
            WebkitMaskImage: "radial-gradient(ellipse 65% 55% at 50% 35%, black 20%, transparent 100%)",
            maskImage: "radial-gradient(ellipse 65% 55% at 50% 35%, black 20%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-[var(--container)]">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* Eyebrow Label */}
          {tag && (
            <motion.div
              {...rise(0)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground shadow-xs"
            >
              <Sparkle aria-hidden="true" className="size-3.5 text-accent fill-accent" />
              <span>{tag}</span>
            </motion.div>
          )}

          {/* Headline */}
          <MutedAccentTitle
            as="h1"
            text={title}
            muted={mutedTitle}
            play
            delay={introDelay + 0.15}
            className="mt-6 text-3xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.1] text-foreground text-center"
          />

          {/* Supporting Paragraph */}
          {description && (
            <motion.p
              {...rise(2)}
              className="mt-6 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-normal text-center"
            >
              {description}
            </motion.p>
          )}

          {/* CTA Buttons */}
          {(primaryButton || secondaryButton) && (
            <motion.div {...rise(3)} className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {primaryButton && (
                <a
                  href={primaryButton.href}
                  className="btn-primary inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-sm sm:text-base font-medium shadow-sm transition-transform active:scale-95"
                >
                  <Calendar className="size-4" />
                  <span>{primaryButton.text}</span>
                  <ArrowRight className="size-4 opacity-70" />
                </a>
              )}
              {secondaryButton && (
                <a
                  href={secondaryButton.href}
                  className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm sm:text-base font-medium transition-colors"
                >
                  <span>{secondaryButton.text}</span>
                </a>
              )}
            </motion.div>
          )}

          {/* Stat Counter */}
          {(statValue || statLabel) && (
            <motion.div
              {...rise(3.5)}
              className="mt-10 inline-flex items-center gap-3.5 sm:gap-4.5 rounded-2xl border border-border/80 bg-card/90 px-4 sm:px-6 py-3 shadow-xs backdrop-blur-sm"
            >
              <div className="relative flex items-center justify-center size-10 rounded-xl bg-accent/10 border border-accent/20 text-accent shrink-0">
                <TrendingUp className="size-5 text-accent" />
                <span className="absolute -top-1 -right-1 flex size-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full size-2.5 bg-accent" />
                </span>
              </div>
              <div className="text-left flex flex-col sm:flex-row sm:items-center sm:gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    {statValue}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-semibold text-accent border border-accent/25">
                    <span className="size-1.5 rounded-full bg-accent" />
                    This Month
                  </span>
                </div>
                <span className="text-xs sm:text-sm text-muted-foreground font-medium">
                  {statLabel}
                </span>
              </div>
            </motion.div>
          )}

          {/* Trust-building & Credibility Elements */}
          <motion.div
            {...rise(4)}
            className="mt-12 pt-8 border-t border-border/70 w-full max-w-3xl flex flex-col items-center"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground/80 mb-4 text-center">
              Built For US Roofing Contractors
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-foreground/80 font-medium">
              {trustPoints.map((point, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-accent shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
