import { NextResponse } from "next/server";
import {
  fetchBackendApi,
  MissingAccessTokenError,
} from "@/lib/backend-api";

export async function GET() {
  try {
    const response = await fetchBackendApi("/api/orders");

    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ?? "application/json",
      },
    });
  } catch (error) {
    if (error instanceof MissingAccessTokenError) {
      return NextResponse.json({ message: error.message }, { status: 401 });
    }

    console.error("Orders proxy error:", error);

    return NextResponse.json(
      { message: "Unable to fetch orders from the backend" },
      { status: 502 },
    );
  }
}
