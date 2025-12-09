import { createClient, type ClientConfig } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

export const sanityConfigured = Boolean(projectId && dataset);

const config: ClientConfig = {
  projectId: projectId || "missing-project-id",
  dataset: dataset || "missing-dataset",
  apiVersion,
  useCdn: process.env.NODE_ENV === "production",
  perspective: "published",
};

export const sanityClient = createClient(config);
