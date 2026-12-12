import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "sanity";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mb-4 text-base leading-relaxed text-inkMuted last:mb-0">{children}</p>,
    h2: ({ children }) => (
      <h2 className="mb-3 mt-10 font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">{children}</h2>
    ),
    h3: ({ children }) => <h3 className="mb-2 mt-6 text-lg font-semibold text-ink">{children}</h3>,
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-4 ml-5 list-disc space-y-2 text-inkMuted marker:text-gold">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mb-4 ml-5 list-decimal space-y-2 text-inkMuted marker:text-gold">{children}</ol>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="text-ink">{children}</strong>,
  },
};

export function RichText({ value }: { value: PortableTextBlock[] | undefined | null }) {
  if (!value || value.length === 0) return null;
  return <PortableText value={value} components={components} />;
}
