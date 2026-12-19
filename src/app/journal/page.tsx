import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JOURNAL_POSTS } from "@/data/journal";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "The Journal — Essays on Light, Design & Celebration",
  description:
    "Editorial notes on designing wedding timelines around natural light, pairing film with digital, and planning multi-day destination weddings.",
};

export default function JournalPage() {
  return (
    <div className="pt-32 pb-24 bg-[var(--surface-ivory)] min-h-screen">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="max-w-3xl pb-14 border-b border-[var(--line-subtle)]">
          <p className="eyebrow">The Journal</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl lg:text-7xl font-light text-[var(--ink-primary)]">
            Notes on light, design & celebration.
          </h1>
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
            Practical wisdom from ten years photographing destination weddings across Europe, the Middle East, India, and Asia.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-14">
          {JOURNAL_POSTS.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.06}>
              <article className="group">
                <Link href={`/journal/${post.slug}`} data-cursor="Read" className="block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--surface-linen)]">
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.22em] text-[var(--accent-gold-deep)]">
                    {post.category} · {post.readTime}
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-light leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-gold-deep)] transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
