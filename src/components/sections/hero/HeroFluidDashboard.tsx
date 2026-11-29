import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  Sparkle,
  ShieldCheck,
  TrendingUp,
  MapPin,
  Clock,
  Check,
  Zap,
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

  const recentLeads = [
    {
      type: "Full Roof Replacement",
      location: "Dallas, TX",
      meta: "Budget: $18k–$25k • Shingle",
      time: "10 mins ago",
    },
    {
      type: "Storm Damage Repair",
      location: "Houston, TX",
      meta: "Insurance Claim • Urgent",
      time: "35 mins ago",
    },
    {
      type: "Shingle Roof Inspection",
      location: "Austin, TX",
      meta: "Property Owner • 2,400 sq ft",
      time: "2 hours ago",
    },
  ];

  return (
    <section
      aria-label="Hero"
      className={`relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-background ${className}`}
    >
      {/* Subtle background glow grid for refined depth without clutter */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-accent/10 via-accent/5 to-transparent blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column - Main Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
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
              className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-5xl font-semibold tracking-tight leading-[1.1] text-foreground text-left"
            />

            {/* Supporting Paragraph */}
            {description && (
              <motion.p
                {...rise(2)}
                className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed font-normal"
              >
                {description}
              </motion.p>
            )}

            {/* CTA Buttons */}
            {(primaryButton || secondaryButton) && (
              <motion.div {...rise(3)} className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                {primaryButton && (
                  <a
                    href={primaryButton.href}
                    className="btn-primary inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-sm font-medium shadow-sm transition-transform active:scale-95"
                  >
                    <Calendar className="size-4" />
                    <span>{primaryButton.text}</span>
                    <ArrowRight className="size-4 opacity-70" />
                  </a>
                )}
                {secondaryButton && (
                  <a
                    href={secondaryButton.href}
                    className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-colors"
                  >
                    <span>{secondaryButton.text}</span>
                  </a>
                )}
              </motion.div>
            )}

            {/* Trust-building & Credibility Elements */}
            <motion.div
              {...rise(4)}
              className="mt-10 pt-8 border-t border-border/70 w-full"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground/80 mb-3.5">
                Built For US Roofing Contractors
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {trustPoints.map((point, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-foreground/80 font-medium">
                    <CheckCircle2 className="size-4 text-accent shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Understated, Sleek Lead Flow Preview */}
          <div className="lg:col-span-5 w-full">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease, delay: introDelay + 0.2 }}
              className="relative rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xl"
            >
              {/* Header Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-foreground leading-none">Live Homeowner Lead Flow</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">Meta Ad Campaigns • Active</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent/10 text-accent text-[11px] font-semibold">
                  <ShieldCheck className="size-3.5" />
                  Guaranteed
                </span>
              </div>

              {/* Monthly Performance Highlight */}
              <div className="mt-4 p-3.5 rounded-xl bg-muted/50 border border-border/60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="size-4 text-accent" />
                    <span className="text-xs font-medium text-foreground">Monthly Qualified Leads</span>
                  </div>
                  <span className="text-xs font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                    18 / 15 Target
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full bg-border/60 rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full w-[100%]" />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Minimum Target: 15 Leads</span>
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">100% Target Met</span>
                </div>
              </div>

              {/* Lead Stream Items */}
              <div className="mt-4 space-y-2.5">
                <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-1">
                  Recent Inbound Enquiries
                </p>

                {recentLeads.map((lead, idx) => (
                  <motion.div
                    key={idx}
                    initial={reduce ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease, delay: introDelay + 0.35 + idx * 0.1 }}
                    className="p-3 rounded-xl border border-border/80 bg-background/60 hover:bg-background transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-foreground">{lead.type}</span>
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                            <Check className="size-3" />
                            Verified
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-[11px] text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="size-3 text-muted-foreground/70" />
                            {lead.location}
                          </span>
                          <span>•</span>
                          <span>{lead.meta}</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-muted-foreground/80 flex items-center gap-1 shrink-0">
                        <Clock className="size-3" />
                        {lead.time}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Lead Pipeline Footer */}
              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1 font-medium">
                  <Zap className="size-3.5 text-accent" />
                  Instant SMS & Email Alerts
                </span>
                <span>Exclusive to your radius</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
