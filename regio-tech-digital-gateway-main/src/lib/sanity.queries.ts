import groq from "groq";

export const homePageQuery = groq`
*[_type == "homePage"][0]{
  heroTitle,
  heroSubtitle,
  heroCtaText,
  heroVideoUrl,
  "heroVideoFile": heroVideoFile.asset->{
    url
  },
  segments[]->{
    _id,
    title,
    "slug": slug.current,
    summary,
    icon,
    heroVideoUrl,
    "heroVideoFile": heroVideoFile.asset->{
      url
    }
  }
}
`;

export const segmentsSlugsQuery = groq`
*[_type == "segment" && defined(slug.current)][].slug.current
`;

export const segmentBySlugQuery = groq`
*[_type == "segment" && slug.current == $slug][0]{
  _id,
  title,
  subtitle,
  description,
  "slug": slug.current,
  summary,
  icon,
  heroVideoUrl,
  "heroVideoFile": heroVideoFile.asset->{
    url
  },
  "posts": *[_type == "post" && references(^._id)] | order(publishedAt desc){
    _id,
    title,
    excerpt,
    content,
    ctaLabel,
    ctaUrl,
    publishedAt,
    "slug": slug.current,
    "imageUrl": image.asset->url
  }
}
`;
