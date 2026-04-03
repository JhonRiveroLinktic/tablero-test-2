import { redirect, type RequestHandler } from "@sveltejs/kit";
import { getConfig, createSessionToken } from "$lib/portal-auth";
import { PUBLIC_APP_NAME, PUBLIC_PORTAL_URL } from "$env/static/public";
import type { PortalUser } from "$lib/portal-auth";

function redirectToPortalWithError(portalUrl: string, error: string, appName: string) {
  const url = new URL(portalUrl);
  url.searchParams.set("sso_error", error);
  url.searchParams.set("app", appName);
  redirect(307, url.toString());
}

export const GET: RequestHandler = async ({ url, cookies }) => {
  const code = url.searchParams.get("code");
  const error = url.searchParams.get("error");
  const state = url.searchParams.get("state");
  const returnTo = url.searchParams.get("return_to") ?? "/";

  const config = getConfig();
  const appName = PUBLIC_APP_NAME || "Aplicación";

  // Portal returned an error
  if (error) {
    console.log("[sso/callback] Portal returned error:", error);
    redirectToPortalWithError(config.portalUrl, error, appName);
  }

  const expectedState = cookies.get("sso_state");

  // Invalid state or no code
  if (!code || !state || state !== expectedState) {
    console.log("[sso/callback] Invalid state, code:", !!code, "state match:", state === expectedState);
    redirectToPortalWithError(config.portalUrl, "invalid_state", appName);
  }

  // Verify code with portal (server-to-server)
  const res = await fetch(`${config.portalUrl}/api/sso/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      code,
      app_id: config.appId,
      app_secret: config.appSecret,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    console.log("[sso/callback] Verify failed:", res.status, err);
    redirectToPortalWithError(config.portalUrl, err?.error ?? "verify_failed", appName);
  }

  const user: PortalUser = await res.json();
  console.log("[sso/callback] User verified:", user.email, "role:", user.role);

  // Create local session
  const token = await createSessionToken(user, config.appSecret, config.cookieMaxAge);

  cookies.set(config.cookieName, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: config.cookieMaxAge,
    path: "/",
  });
  cookies.delete("sso_state", { path: "/auth/sso/callback" });

  redirect(307, returnTo);
};
