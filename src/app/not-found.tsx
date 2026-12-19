import Link from "next/link";
import { SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="flex min-h-[82vh] flex-col items-center justify-center bg-[var(--surface-ivory)] px-6 text-center pt-24">
      <p className="eyebrow">404 · Page Not Found</p>
      <h1 className="mt-4 font-display text-6xl sm:text-7xl font-light text-[var(--ink-primary)]">
        This chapter has drifted away.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
        The page you are looking for may have moved or been archived. Return to {SITE.name} to continue exploring our real weddings and films.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-[var(--surface-espresso)] px-7 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)] transition-colors"
        >
          Return Home
        </Link>
        <Link
          href="/portfolio"
          className="rounded-full border border-[var(--line-strong)] px-7 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[var(--ink-primary)] hover:bg-[var(--surface-linen)] transition-colors"
        >
          View Portfolio
        </Link>
      </div>
    </div>
  );
}
