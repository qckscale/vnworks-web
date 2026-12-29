"use client";

import { svSELocale } from "@sanity/locale-sv-se";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemas";

const SETTINGS = "siteSettings";

export default defineConfig({
  name: "default",
  title: "VNWorks",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      title: "Innehåll",
      structure: (S) =>
        S.list()
          .title("Innehåll")
          .items([
            S.documentTypeListItem("arbete").title("Arbeten"),
            S.divider(),
            S.listItem()
              .title("Inställningar")
              .id(SETTINGS)
              .child(S.document().schemaType(SETTINGS).documentId(SETTINGS).title("Inställningar")),
          ]),
    }),
    svSELocale(),
    ...(process.env.NODE_ENV === "development" ? [visionTool({ defaultApiVersion: apiVersion })] : []),
  ],
  schema: {
    types: schemaTypes,
    // Inställningar finns bara i ett exemplar och skapas inte via "Ny".
    templates: (templates) => templates.filter(({ schemaType }) => schemaType !== SETTINGS),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType === SETTINGS
        ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : actions,
  },
});
