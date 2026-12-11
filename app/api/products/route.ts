import { NextResponse } from "next/server";

import {
  fetchBackendApi,
  MissingAccessTokenError,
} from "@/lib/backend-api";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const response = await fetchBackendApi("/api/products", {
      method: "POST",
      body: formData,
    });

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

    console.error("Product creation proxy error:", error);

    return NextResponse.json(
      { message: "Unable to create product through the backend" },
      { status: 502 },
    );
  }
}
