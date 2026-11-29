import { motion } from "framer-motion";
import { useEffect } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type LoadingScreenProps = {
  onComplete: () => void;
  name: string;
  role: string;
};

const WELCOME_WORD = "Welcome";

export function LoadingScreen({ onComplete, name, role }: LoadingScreenProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const displayName = name.trim() || "Mehdi Azzam";

  useEffect(() => {
    const duration = prefersReducedMotion ? 250 : 1700;
    const timer = window.setTimeout(onComplete, duration);
    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-canvas px-6"
      role="status"
      aria-label={`Welcome to ${displayName}'s portfolio, ${role}`}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0, transition: { duration: 0.2 } }
          : { opacity: 0, y: -12, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
      }
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            "radial-gradient(640px 420px at 30% 38%, hsl(var(--color-accent) / 0.16), transparent 60%), radial-gradient(520px 360px at 72% 62%, hsl(var(--color-accent-2) / 0.13), transparent 55%)",
        }}
        aria-hidden
      />

      <div className="relative flex max-w-md flex-col items-center gap-5 text-center">
        <motion.span
          className="h-0.5 w-12 origin-center bg-accent"
          initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        />

        <div
          className="flex items-baseline justify-center font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl"
          aria-hidden
        >
          {WELCOME_WORD.split("").map((letter, index) => (
            <span key={`${letter}-${index}`} className="inline-block overflow-hidden pb-1">
              <motion.span
                className="inline-block"
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: "110%", opacity: 0, rotate: 4 }
                }
                animate={{ y: "0%", opacity: 1, rotate: 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.15 }
                    : {
                        duration: 0.55,
                        delay: 0.08 + index * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              >
                {letter}
              </motion.span>
            </span>
          ))}
          <span className="inline-block overflow-hidden pb-1">
            <motion.span
              className="inline-block text-accent"
              initial={prefersReducedMotion ? false : { y: "110%", opacity: 0, scale: 0.6 }}
              animate={{ y: "0%", opacity: 1, scale: 1 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.15 }
                  : {
                      duration: 0.45,
                      delay: 0.08 + WELCOME_WORD.length * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              .
            </motion.span>
          </span>
        </div>

        <motion.p
          className="max-w-xs text-sm leading-relaxed text-ink-muted sm:text-base"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.15 }
              : { duration: 0.5, delay: 0.52, ease: [0.22, 1, 0.36, 1] }
          }
        >
          Glad you&apos;re here. Stepping into {displayName}&apos;s portfolio.
        </motion.p>

        <motion.p
          className="eyebrow"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={
            prefersReducedMotion ? { duration: 0.15 } : { duration: 0.45, delay: 0.72 }
          }
        >
          {role}
        </motion.p>

        <motion.div
          className="mt-1 h-0.5 w-44 overflow-hidden rounded-full bg-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: prefersReducedMotion ? 0 : 0.2 }}
        >
          <motion.div
            className="h-full w-full origin-left bg-accent"
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.2 }
                : { duration: 1.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }
            }
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
