import { groq } from "next-sanity";

const projectFields = groq`
  _id,
  title,
  "slug": slug.current,
  status,
  district,
  address,
  mapsUrl,
  completionYear,
  progressPercentage,
  description,
  heroImage,
  gallery,
  featured,
  publishedDate,
  seo
`;

export const projectsByStatusQuery = groq`
  *[_type == "project" && status == $status] | order(featured desc, publishedDate desc) {
    ${projectFields}
  }
`;

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0]{
    ${projectFields}
  }
`;

export const allProjectSlugsQuery = groq`*[_type == "project" && defined(slug.current)]{"slug": slug.current, _updatedAt}`;

export const testimonialsQuery = groq`
  *[_type == "testimonial" && defined(text)] | order(coalesce(order, 999) asc, _createdAt desc)[0...6]{
    _id, name, text, rating, project, source
  }
`;

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]`;
export const projectsMapQuery = groq`*[_type == "siteSettings"][0].projectsMapUrl`;
export const homepageHeroQuery = groq`*[_type == "homepageHero"][0]`;
export const aboutContentQuery = groq`*[_type == "aboutContent"][0]`;
export const contactInfoQuery = groq`*[_type == "contactInfo"][0]{..., "mapCoordinates": mapCoordinates}`;

const postFields = groq`
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  publishedAt,
  _updatedAt,
  body
`;

export const allPostsQuery = groq`*[_type == "post" && defined(slug.current)] | order(publishedAt desc){${postFields}}`;
export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0]{${postFields}}`;
