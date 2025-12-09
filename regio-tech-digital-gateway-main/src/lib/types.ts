export interface SanityImage {
  url?: string;
  alt?: string;
}

export interface SegmentSummary {
  _id: string;
  title: string;
  slug: string;
  summary?: string;
  icon?: string;
  heroVideoUrl?: string;
  heroVideoFile?: SanityImage;
}

export interface Post {
  _id: string;
  title: string;
  excerpt?: string;
  content?: string;
  imageUrl?: string;
  publishedAt?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  slug?: string;
}

export interface HomePageData {
  heroTitle?: string;
  heroSubtitle?: string;
  heroCtaText?: string;
  heroVideoUrl?: string;
  heroVideoFile?: SanityImage;
  segments: SegmentSummary[];
}

export interface SegmentPageData extends SegmentSummary {
  subtitle?: string;
  description?: string;
  posts: Post[];
}
