import Link from "next/link";
import type { ReactNode } from "react";

interface ContextualLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/**
 * Semantic inline internal link for contextual SEO navigation across resort pages.
 */
export function ContextualLink({
  href,
  children,
  className = "",
}: ContextualLinkProps) {
  return (
    <Link
      href={href}
      className={`text-[var(--teal)] font-medium underline underline-offset-4 decoration-[var(--sand-border)] hover:decoration-[var(--teal)] transition-colors ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
