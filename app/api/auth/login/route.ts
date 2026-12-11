import { NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/backend-api";
import { getAuthCookieOptions, getCookieValue } from "@/lib/auth-cookies";

export async function POST(request: Request) {
  try {
    const backendResponse = await fetch(`${getBackendUrl()}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": request.headers.get("content-type") ?? "application/json",
      },
      body: await request.text(),
      cache: "no-store",
    });

    const response = NextResponse.json(
      { message: backendResponse.ok ? "Login successful" : "Login failed" },
      { status: backendResponse.status },
    );

    if (backendResponse.ok) {
      const setCookies = backendResponse.headers.getSetCookie();
      const accessToken = getCookieValue(setCookies, "accessToken");
      const refreshToken = getCookieValue(setCookies, "refreshToken");

      if (!accessToken || !refreshToken) {
        console.error("Login response did not include both auth cookies");

        return NextResponse.json(
          { message: "The authentication server did not set the session cookies" },
          { status: 502 },
        );
      }

      response.cookies.set(
        "accessToken",
        accessToken,
        getAuthCookieOptions(request.url, 60 * 60),
      );
      response.cookies.set(
        "refreshToken",
        refreshToken,
        getAuthCookieOptions(request.url, 60 * 60 * 24 * 7),
      );
    }

    return response;
  } catch (error) {
    console.error("Login proxy error:", error);

    return NextResponse.json(
      { message: "Unable to contact the authentication server" },
      { status: 502 },
    );
  }
}
