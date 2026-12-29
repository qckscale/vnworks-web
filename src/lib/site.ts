const productionUrl = "https://vnworks.se";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || productionUrl;

/**
 * Google släpps in först när NEXT_PUBLIC_SITE_URL är satt till den riktiga domänen.
 * Sätt den bara för Production i Vercel, och först när sidan ska lanseras.
 */
export const isIndexable = process.env.NEXT_PUBLIC_SITE_URL === productionUrl;
