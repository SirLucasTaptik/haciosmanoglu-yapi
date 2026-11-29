import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { trTRLocale } from "@sanity/locale-tr-tr";
import { schema } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";
import { projectId, dataset, apiVersion } from "./lib/sanity/client";

export default defineConfig({
  name: "haciosmanoglu-yapi",
  title: "Hacıosmanoğlu Yapı — İçerik Yönetimi",
  projectId: projectId!,
  dataset,
  basePath: "/studio",
  schema,
  plugins: [
    // Studio arayüzünü (menüler, butonlar, uyarılar) Türkçe gösterir.
    trTRLocale(),
    structureTool({ structure }),
    // Vision (raw GROQ query tool) is a developer tool with no Turkish UI —
    // only show it in local development so the admin isn't confused by it.
    ...(process.env.NODE_ENV === "development"
      ? [visionTool({ defaultApiVersion: apiVersion })]
      : []),
  ],
});
