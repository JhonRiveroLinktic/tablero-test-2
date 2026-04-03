import { PORTAL_URL, PORTAL_APP_ID, PORTAL_APP_SECRET } from "$env/static/private";
import type { PortalAuthConfig } from "./types";

export function getConfig(): PortalAuthConfig {
  if (!PORTAL_URL || !PORTAL_APP_ID || !PORTAL_APP_SECRET) {
    throw new Error("Missing PORTAL_URL, PORTAL_APP_ID, or PORTAL_APP_SECRET");
  }

  return {
    portalUrl: PORTAL_URL,
    appId: PORTAL_APP_ID,
    appSecret: PORTAL_APP_SECRET,
    cookieName: "__portal_session",
    cookieMaxAge: 28800, // 8 hours
  };
}
