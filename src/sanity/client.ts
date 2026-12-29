import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

// Utan Sanitys CDN, som kan svara med gammalt innehåll efter en ändring.
// Next.js cachar redan svaren i en minut, se queries.ts.
export const client = createClient({ projectId, dataset, apiVersion, useCdn: false });
