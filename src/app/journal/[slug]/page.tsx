import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JOURNAL_POSTS } from "@/data/journal";
import { formatDateLocale } from "@/lib/currency";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage }],
    },
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="pt-32 pb-24 bg-[var(--surface-ivory)]">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
        </Link>

        <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-[var(--accent-gold-deep)]">
          {post.category} · {formatDateLocale(post.date, "en-US")} · {post.readTime}
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl font-light leading-[1.08] text-[var(--ink-primary)]">
          {post.title}
        </h1>
        <p className="mt-5 font-display text-2xl font-light leading-relaxed text-[var(--ink-secondary)]">
          {post.excerpt}
        </p>
      </div>

      <div className="mx-auto max-w-5xl px-6 sm:px-8 my-12">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--surface-linen)]">
          <Image
            src={post.coverImage}
            alt={post.coverAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 sm:px-8 space-y-6 text-base leading-[1.85] text-[var(--ink-secondary)]">
        {post.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}

        <div className="mt-14 pt-10 border-t border-[var(--line-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display text-2xl font-light text-[var(--ink-primary)]">
            Planning a celebration of your own?
          </p>
          <Link
            href="/contact"
            className="rounded-full bg-[var(--surface-espresso)] px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)] transition-colors"
          >
            Check your date
          </Link>
        </div>
      </div>
    </article>
  );
}
