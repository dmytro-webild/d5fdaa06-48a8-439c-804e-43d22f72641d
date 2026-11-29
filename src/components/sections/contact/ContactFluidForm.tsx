import { motion, useReducedMotion } from "motion/react";
import { Sparkle, Calendar, ArrowRight, ShieldCheck } from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type ContactFluidFormProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  reassuranceText?: string;
  ariaLabel?: string;
  className?: string;
  // Backward compatibility props (optional)
  nameLabel?: string;
  emailLabel?: string;
  companyLabel?: string;
  messageLabel?: string;
  placeholders?: Record<string, string>;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  variant?: string;
  avatars?: unknown[];
  note?: string;
  calendar?: unknown;
  status?: unknown;
  imageSrc?: string;
  imageAlt?: string;
};

const ContactFluidForm = ({
  tag = "Ready to Scale Your Roofing Business?",
  title = "Book your free strategy call and claim your territory.",
  mutedTitle = "and claim your territory.",
  description = "Speak directly with our roofing growth team to see how our done-for-you Meta ad system generates 15+ exclusive qualified leads every single month.",
  buttonText = "Book Your Free Call",
  buttonHref = "mailto:lumlidigital.info@gmail.com?subject=Book%20Roofing%20Strategy%20Call",
  reassuranceText = "Free 15-minute consultation · No obligation.",
  ariaLabel = "Book your free call",
  className = "",
}: ContactFluidFormProps) => {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: base, ease, delay },
  });

  return (
    <section
      aria-label={ariaLabel}
      className={`relative py-[var(--section-space)] text-foreground bg-background overflow-hidden ${className}`}
    >
      {/* Background ambient glow effect */}
      <div
        className="pointer-events-none absolute inset-0 select-none z-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="h-[400px] w-[600px] max-w-full rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-[var(--container)]">
        <div className="kit-card relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-8 sm:p-12 md:p-16 lg:p-20 text-center shadow-xl">
          {/* Faint square grid accent background pattern inside card */}
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage: `linear-gradient(to right, var(--accent) 1px, transparent 1px), linear-gradient(to bottom, var(--accent) 1px, transparent 1px)`,
              backgroundSize: "36px 36px",
              WebkitMaskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, black 30%, transparent 100%)",
              maskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, black 30%, transparent 100%)",
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
            <motion.div
              {...rise(0)}
              className="mb-4 flex size-12 shrink-0 items-center justify-center rounded-xl bg-white p-2 shadow-md"
            >
              <img
                src="https://storage.googleapis.com/webild/users/user_3FlzQsxiYdrM4aXHZmSOeQNKP1F/uploaded-1795968650606-qis5gmql.png"
                alt="Lumli Digital"
                className="h-full w-full object-contain"
              />
            </motion.div>

            {tag && (
              <motion.div
                {...rise(0.05)}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/80 px-3.5 py-1.5 text-foreground/85 backdrop-blur-sm"
              >
                <Sparkle aria-hidden="true" className="size-3.5 text-primary" fill="currentColor" />
                <span className="text-[length:var(--text-small)] font-medium">{tag}</span>
              </motion.div>
            )}

            <MutedAccentTitle
              text={title}
              muted={mutedTitle}
              as="h2"
              className="mt-6 text-[length:var(--text-h1)] font-medium tracking-tight text-balance leading-tight"
            />

            {description && (
              <motion.p
                {...rise(0.1)}
                className="mt-6 text-[length:var(--text-body-lg)] text-muted-foreground max-w-xl mx-auto leading-relaxed text-pretty"
              >
                {description}
              </motion.p>
            )}

            <motion.div {...rise(0.2)} className="mt-8 flex flex-col items-center">
              <a
                href={buttonHref}
                className="btn-primary inline-flex items-center justify-center gap-3 px-8 py-3.5 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <Calendar className="size-5" />
                <span>{buttonText}</span>
                <ArrowRight className="size-5" />
              </a>

              {reassuranceText && (
                <p className="mt-4 flex items-center justify-center gap-2 text-[length:var(--text-small)] text-muted-foreground">
                  <ShieldCheck className="size-4 text-primary shrink-0" />
                  <span>{reassuranceText}</span>
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFluidForm;
