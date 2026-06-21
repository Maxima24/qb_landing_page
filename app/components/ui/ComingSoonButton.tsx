"use client";

import type { ReactNode } from "react";
import Button from "./Button";
import { useComingSoon, type ComingSoonKind } from "./ComingSoon";

type Variant = "solid" | "outline" | "ghost" | "dark" | "white";
type Size = "sm" | "md" | "lg";

/**
 * A worded CTA that opens the app-wide "Coming soon" modal instead of
 * navigating. Mirrors <Button>'s visual API so swaps are drop-in.
 */
export default function ComingSoonButton({
  kind,
  children,
  variant,
  size,
  className,
  onClick,
}: {
  kind: ComingSoonKind;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
}) {
  const { openComingSoon } = useComingSoon();
  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => {
        onClick?.();
        openComingSoon(kind);
      }}
    >
      {children}
    </Button>
  );
}
