import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FullscreenVideoHero from "@/components/FullscreenVideoHero";
import LogoHeader from "@/components/LogoHeader";
import PostList from "@/components/PostList";
import { sanityClient, sanityConfigured } from "@/lib/sanity.client";
import { segmentBySlugQuery, segmentsSlugsQuery } from "@/lib/sanity.queries";
import type { SegmentPageData } from "@/lib/types";

export const revalidate = 60;

async function getSegmentPageData(slug: string) {
  const fallback: SegmentPageData = {
    _id: slug,
    title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    slug,
    subtitle: "Innovative IT-Lösungen für dieses Segment",
    summary: "Kurzbeschreibung des Segments.",
    heroVideoUrl: "",
    posts: [
      {
        _id: `${slug}-1`,
        title: "Digitale Transformation im Fokus",
        excerpt: "Entdecken Sie, wie moderne IT-Lösungen Ihre Prozesse optimieren und effizienter gestalten können.",
        publishedAt: "2024-03-15",
      },
      {
        _id: `${slug}-2`,
        title: "Automatisierung leicht gemacht",
        excerpt: "Erfahren Sie mehr über intelligente Automatisierungslösungen für Ihren Bereich.",
        publishedAt: "2024-03-12",
      },
      {
        _id: `${slug}-3`,
        title: "Zukunftssichere Technologien",
        excerpt: "Investieren Sie in nachhaltige IT-Infrastruktur für langfristigen Erfolg.",
        publishedAt: "2024-03-08",
      },
    ],
  };

  if (!sanityConfigured) {
    return fallback;
  }

  try {
    const data = await sanityClient.fetch<SegmentPageData>(segmentBySlugQuery, { slug });
    return data;
  } catch (error) {
    console.warn("Falle auf statische Segment-Daten zurück (Sanity nicht erreichbar).", error);
    return fallback;
  }
}

export async function generateStaticParams() {
  const fallbackSlugs = ["segment-1", "segment-2", "segment-3", "segment-4", "segment-5", "segment-6"].map((slug) => ({
    slug,
  }));

  if (!sanityConfigured) {
    return fallbackSlugs;
  }

  try {
    const slugs = await sanityClient.fetch<string[]>(segmentsSlugsQuery);
    return slugs?.map((slug) => ({ slug })) || fallbackSlugs;
  } catch (error) {
    console.warn("Falle auf statische Segment-Slugs zurück (Sanity nicht erreichbar).", error);
    return fallbackSlugs;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const data = await getSegmentPageData(params.slug);
  return {
    title: data?.title ? `${data.title} | Regio Tech` : "Segment | Regio Tech",
    description: data?.subtitle || data?.summary || "Regio Tech Segment",
  };
}

export default async function SegmentPage({ params }: { params: { slug: string } }) {
  const data = await getSegmentPageData(params.slug);

  if (!data?._id) {
    notFound();
  }

  const videoSrc = data.heroVideoFile?.url || data.heroVideoUrl;
  const posts =
    data?.posts?.map((post) => ({
      id: post._id,
      title: post.title,
      description: post.excerpt,
      imageSrc: post.imageUrl,
      date: post.publishedAt
        ? new Date(post.publishedAt).toLocaleDateString("de-DE", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : undefined,
      ctaLabel: post.ctaLabel,
      ctaUrl: post.ctaUrl,
    })) || [];

  return (
    <div className="min-h-screen bg-background">
      <LogoHeader />
      <FullscreenVideoHero
        title={data.title}
        subtitle={data.subtitle || data.summary || "Innovative IT-Lösungen"}
        videoSrc={videoSrc}
        showCTA={false}
      />
      <PostList posts={posts} />
    </div>
  );
}
