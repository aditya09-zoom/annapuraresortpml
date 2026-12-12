import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: readonly BreadcrumbItem[];
  light?: boolean;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`text-xs uppercase tracking-[0.2em] ${
        light ? "text-[var(--sand)]" : "text-[var(--teal)]"
      }`}
    >
      <ol className="flex flex-wrap items-center justify-center gap-y-1">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center">
              {idx > 0 && <span className="mx-2 opacity-70">/</span>}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    light ? "hover:text-[var(--white)]" : "hover:underline"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={light ? "text-[var(--white)]" : "text-[var(--slate)]"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
