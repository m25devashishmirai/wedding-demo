import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WEDDINGS } from "@/data/weddings";
import { WeddingStoryClient } from "@/components/WeddingStoryClient";

export function generateStaticParams() {
  return WEDDINGS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = WEDDINGS.find((w) => w.slug === slug);
  if (!story) return {};
  return {
    title: `${story.couple} — ${story.location}`,
    description: story.excerpt,
    openGraph: {
      title: `${story.couple} | ${story.title}`,
      description: story.excerpt,
      images: [{ url: story.coverImage }],
    },
  };
}

export default async function WeddingStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = WEDDINGS.find((w) => w.slug === slug);
  if (!story) notFound();
  return <WeddingStoryClient story={story} />;
}
