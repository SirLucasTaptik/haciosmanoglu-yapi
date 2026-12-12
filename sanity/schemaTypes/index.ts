import type { SchemaTypeDefinition } from "sanity";

import { project } from "./project";
import { homepageHero } from "./homepageHero";
import { aboutContent } from "./aboutContent";
import { contactInfo } from "./contactInfo";
import { siteSettings } from "./siteSettings";
import { testimonial } from "./testimonial";
import { seo } from "./seo";
import { post } from "./post";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Documents
    project,
    homepageHero,
    aboutContent,
    contactInfo,
    siteSettings,
    testimonial,
    post,
    // Reusable objects
    seo,
  ],
};
