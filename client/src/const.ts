export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "App";

export const APP_LOGO = "/kw-logo.jpg";

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};

// Compliance notice URLs
export const COMPLIANCE_URLS = {
  fairHousing: 'https://www.hud.gov/program_offices/fair_housing_equal_opp',
  standardOperatingProcedure: 'https://www.kw.com/agent/miltoncoste',
  reasonableAccommodation: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/reasonable_accommodations_and_modifications',
  rentersRights: 'https://www.nyc.gov/site/rentguidelinesboard/resources/tenants-rights.page',
  consumerProtection: 'https://www.dos.ny.gov/licensing/docs/FairHousingNotice.pdf'
};

// Agent contact information
export const AGENT_INFO = {
  name: 'Milton Coste',
  title: 'Licensed Real Estate Associate Broker',
  company: 'Keller Williams NYC',
  phone: '(917) 416-7433',
  email: 'mcoste@kwnyc.com',
  website: 'https://www.miltoncoste.com',
  calendlyUrl: 'https://calendly.com/mcoste',
  whatsapp: '19174167433',
  social: {
    instagram: 'https://instagram.com/miltoncoste',
    facebook: 'https://facebook.com/miltoncoste',
    linkedin: 'https://linkedin.com/in/miltoncoste',
    youtube: 'https://youtube.com/@MiltonCosteRE',
    tiktok: 'https://tiktok.com/@miltoncoste',
    twitter: 'https://twitter.com/miltoncoste',
  }
};
