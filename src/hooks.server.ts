import { redirect, type Handle } from "@sveltejs/kit";
import { nanoid } from "nanoid";
import { getConfig, verifySessionToken } from "$lib/portal-auth";

export const handle: Handle = async ({ event, resolve }) => {
  const { pathname } = event.url;

  // Allow SSO callback route
  if (pathname.startsWith("/auth/sso/callback")) {
    return resolve(event);
  }

  // Check local session cookie
  const config = getConfig();
  const token = event.cookies.get(config.cookieName);

  if (token) {
    const user = await verifySessionToken(token, config.appSecret);
    if (user) {
      event.locals.user = user;
      return resolve(event);
    }
  }

  // No valid session → silent check against portal
  const state = nanoid();
  const callbackUrl = `${event.url.origin}/auth/sso/callback`;

  const silentUrl = new URL(`${config.portalUrl}/api/sso/silent`);
  silentUrl.searchParams.set("app_id", config.appId);
  silentUrl.searchParams.set("redirect_uri", callbackUrl);
  silentUrl.searchParams.set("state", state);
  silentUrl.searchParams.set("return_to", pathname);

  event.cookies.set("sso_state", state, {
    httpOnly: true,
    secure: true,
    maxAge: 60,
    path: "/auth/sso/callback",
  });

  redirect(307, silentUrl.toString());
};
