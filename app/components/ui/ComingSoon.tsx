"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Smartphone, UtensilsCrossed, X } from "lucide-react";
import Button from "./Button";

export type ComingSoonKind = "app" | "order";

type Ctx = { openComingSoon: (kind: ComingSoonKind) => void };

const ComingSoonContext = createContext<Ctx | null>(null);

/** Access the app-wide "Coming soon" modal. */
export function useComingSoon() {
  const ctx = useContext(ComingSoonContext);
  if (!ctx) {
    throw new Error("useComingSoon must be used within <ComingSoonProvider>");
  }
  return ctx;
}

const COPY: Record<
  ComingSoonKind,
  { icon: typeof Smartphone; eyebrow: string; title: string; body: string }
> = {
  order: {
    icon: UtensilsCrossed,
    eyebrow: "Coming soon",
    title: "Ordering is almost here",
    body: "Online ordering launches in Ile-Ife very soon. We're getting our kitchens and riders ready — check back shortly!",
  },
  app: {
    icon: Smartphone,
    eyebrow: "Coming soon",
    title: "The QuickBite app is on its way",
    body: "We'll be live on the App Store and Google Play soon. Hang tight — it's worth the wait!",
  },
};

export function ComingSoonProvider({ children }: { children: ReactNode }) {
  const [kind, setKind] = useState<ComingSoonKind | null>(null);
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  const openComingSoon = useCallback((next: ComingSoonKind) => setKind(next), []);
  const close = useCallback(() => setKind(null), []);

  const isOpen = kind !== null;

  // Esc to close + lock body scroll while open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Move focus into the dialog for keyboard + screen-reader users.
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  const content = kind ? COPY[kind] : null;
  const Icon = content?.icon;

  return (
    <ComingSoonContext.Provider value={{ openComingSoon }}>
      {children}

      <AnimatePresence>
        {isOpen && content ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute inset-0 h-full w-full cursor-default bg-navy/60 backdrop-blur-sm"
            />

            {/* Dialog */}
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="coming-soon-title"
              tabIndex={-1}
              initial={reduce ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-card-hover outline-none ring-1 ring-border"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-pill text-muted transition-colors hover:bg-black/5 hover:text-navy"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>

              {Icon ? (
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-dark">
                  <Icon className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
                </span>
              ) : null}

              <span className="mt-5 inline-flex items-center gap-2 rounded-pill bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-brand-dark ring-1 ring-brand/10">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-pill bg-brand opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-pill bg-brand" />
                </span>
                {content.eyebrow}
              </span>

              <h2
                id="coming-soon-title"
                className="mt-4 font-display text-2xl font-extrabold text-navy"
              >
                {content.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {content.body}
              </p>
              <p className="mt-4 text-sm font-semibold text-brand-dark">
                Live in Ile-Ife · Nigeria next
              </p>

              <div className="mt-7">
                <Button onClick={close} size="md" className="w-full sm:w-auto sm:px-10">
                  Got it
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </ComingSoonContext.Provider>
  );
}
