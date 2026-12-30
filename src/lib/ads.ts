// Google Ads-taggen. Är någon av variablerna tom finns varken tagg, cookiebanner eller text om kakor.
export const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
const conversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL ?? "";

export const isAdsEnabled = Boolean(adsId && conversionLabel);
export const conversionTarget = `${adsId}/${conversionLabel}`;
