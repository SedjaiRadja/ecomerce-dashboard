import { NextResponse } from "next/server";
import { getBackendUrl } from "@/lib/backend-api";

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

    for (const cookie of backendResponse.headers.getSetCookie()) {
      response.headers.append("Set-Cookie", cookie);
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
