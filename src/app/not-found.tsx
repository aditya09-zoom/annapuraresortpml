import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found on Annapurna Resort by PML. Explore our homepage, photo gallery, Puri travel guides, or contact page.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="pt-36 pb-24 bg-[var(--sand)] min-h-[70vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--teal)] mb-3">
          404 &bull; Page Not Found
        </p>
        <h1 className="font-semibold text-[var(--navy)]">
          We Could Not Find That Page
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--slate)] leading-relaxed">
          The link you followed may have moved or is unavailable. Return to the homepage or explore our resort details, photo gallery, and contact options below.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
          <Link href="/" className="btn-primary w-full sm:w-auto">
            Back to Homepage
          </Link>
          <Link href="/gallery" className="btn-secondary-teal w-full sm:w-auto">
            View Photo Gallery
          </Link>
          <Link href="/contact" className="btn-secondary-teal w-full sm:w-auto">
            Contact Front Desk
          </Link>
        </div>
      </div>
    </section>
  );
}
