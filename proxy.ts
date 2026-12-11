import { NextRequest, NextResponse } from "next/server";

import { getAuthCookieOptions } from "@/lib/auth-cookies";
import { getBackendUrl } from "@/lib/backend-api";

const ACCESS_TOKEN_REFRESH_WINDOW_MS = 60_000;

type RefreshResponse = {
  accessToken: string;
};

function isRefreshResponse(value: unknown): value is RefreshResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "accessToken" in value &&
    typeof value.accessToken === "string" &&
    value.accessToken.length > 0
  );
}

function isAccessTokenNearExpiry(token: string): boolean {
  try {
    const payload = token.split(".")[1];

    if (!payload) {
      return true;
    }

    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const claims: unknown = JSON.parse(atob(paddedBase64));

    if (
      typeof claims !== "object" ||
      claims === null ||
      !("exp" in claims) ||
      typeof claims.exp !== "number"
    ) {
      return true;
    }

    return claims.exp * 1000 <= Date.now() + ACCESS_TOKEN_REFRESH_WINDOW_MS;
  } catch {
    return true;
  }
}

function unauthenticatedResponse(request: NextRequest): NextResponse {
  if (request.nextUrl.pathname.startsWith("/api/")) {
    const response = NextResponse.json(
      { message: "Authentication is required" },
      { status: 401 },
    );
    response.cookies.delete("accessToken");
    response.cookies.delete("refreshToken");
    return response;
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/login";
  loginUrl.search = "";

  const response = NextResponse.redirect(loginUrl);
  response.cookies.delete("accessToken");
  response.cookies.delete("refreshToken");
  return response;
}

function refreshFailedResponse(): NextResponse {
  return NextResponse.json(
    { message: "Unable to refresh the authentication session" },
    { status: 502 },
  );
}

export async function proxy(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  if (accessToken && !isAccessTokenNearExpiry(accessToken)) {
    return NextResponse.next();
  }

  if (!refreshToken) {
    return unauthenticatedResponse(request);
  }

  let backendResponse: Response;

  try {
    backendResponse = await fetch(`${getBackendUrl()}/api/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Session refresh request failed:", error);
    return refreshFailedResponse();
  }

  if (backendResponse.status === 401) {
    return unauthenticatedResponse(request);
  }

  if (!backendResponse.ok) {
    console.error("Session refresh failed with status:", backendResponse.status);
    return refreshFailedResponse();
  }

  let data: unknown;

  try {
    data = await backendResponse.json();
  } catch (error) {
    console.error("Session refresh returned invalid JSON:", error);
    return refreshFailedResponse();
  }

  if (!isRefreshResponse(data)) {
    console.error("Session refresh response did not include an access token");
    return refreshFailedResponse();
  }

  request.cookies.set("accessToken", data.accessToken);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("cookie", request.cookies.toString());

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.cookies.set(
    "accessToken",
    data.accessToken,
    getAuthCookieOptions(request.url, 60 * 60),
  );

  return response;
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/orders/:path*",
    "/products/:path*",
    "/api/orders/:path*",
    "/api/products/:path*",
  ],
};
