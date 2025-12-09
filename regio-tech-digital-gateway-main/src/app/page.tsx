import CategoryGrid from "@/components/CategoryGrid";
import FullscreenVideoHero from "@/components/FullscreenVideoHero";
import LogoHeader from "@/components/LogoHeader";
import { sanityClient, sanityConfigured } from "@/lib/sanity.client";
import { homePageQuery } from "@/lib/sanity.queries";
import type { HomePageData } from "@/lib/types";

export const revalidate = 60;

async function getHomePageData() {
  try {
    if (!sanityConfigured) {
      throw new Error("Sanity not configured");
    }

    const data = await sanityClient.fetch<HomePageData>(homePageQuery);
    return data;
  } catch (error) {
    console.warn("Falle auf statische Startseiten-Daten zurück (Sanity nicht konfiguriert oder nicht erreichbar).", error);
    return {
      heroTitle: "Digitalisierung für die Region",
      heroSubtitle: "Innovative IT-Lösungen für Ihre Zukunft",
      heroCtaText: "Entdecken Sie unsere Bereiche",
      segments: [
        { _id: "1", title: "Segment 1", slug: "segment-1", summary: "Innovative Lösungen für den ersten Bereich", icon: "🌾" },
        { _id: "2", title: "Segment 2", slug: "segment-2", summary: "Digitale Transformation für Segment 2", icon: "🏭" },
        { _id: "3", title: "Segment 3", slug: "segment-3", summary: "Moderne Technologien für Segment 3", icon: "🏔️" },
        { _id: "4", title: "Segment 4", slug: "segment-4", summary: "Intelligente Systeme für Segment 4", icon: "🏛️" },
        { _id: "5", title: "Segment 5", slug: "segment-5", summary: "Nachhaltige IT für Segment 5", icon: "⚡" },
        { _id: "6", title: "Segment 6", slug: "segment-6", summary: "Effiziente Prozesse für Segment 6", icon: "🚚" },
      ],
    } satisfies HomePageData;
  }
}

export default async function HomePage() {
  const data = await getHomePageData();
  const videoSrc = data?.heroVideoFile?.url || data?.heroVideoUrl;
  const segments =
    data?.segments?.filter((segment) => segment?.slug)?.map((segment) => ({
      slug: segment.slug,
      title: segment.title || "Segment",
      description: segment.summary,
      icon: segment.icon,
    })) || [];

  return (
    <div className="min-h-screen bg-background">
      <LogoHeader />
      <FullscreenVideoHero
        title={data?.heroTitle || "Digitalisierung für die Region"}
        subtitle={data?.heroSubtitle || "Innovative IT-Lösungen für Ihre Zukunft"}
        showCTA
        ctaText={data?.heroCtaText || "Entdecken Sie unsere Bereiche"}
        ctaHref="#segments"
        videoSrc={videoSrc}
      />
      <CategoryGrid categories={segments} />
    </div>
  );
}
