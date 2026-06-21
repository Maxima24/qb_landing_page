"use client";

import type { ReactNode } from "react";
import { useComingSoon, type ComingSoonKind } from "./ComingSoon";

/**
 * A bare clickable wrapper that opens the "Coming soon" modal. Used for
 * card-shaped CTAs and store badges that carry their own styling/markup
 * (so it renders a plain <button> rather than the styled <Button>).
 */
export default function ComingSoonTrigger({
  kind,
  children,
  className = "",
  ariaLabel,
}: {
  kind: ComingSoonKind;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  const { openComingSoon } = useComingSoon();
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() => openComingSoon(kind)}
      className={className}
    >
      {children}
    </button>
  );
}
