import { NextResponse } from "next/server";

import {
  fetchBackendApi,
  MissingAccessTokenError,
} from "@/lib/backend-api";

type RouteContext = {
  params: Promise<{ id: string }>;
};

async function proxyProductRequest(
  request: Request,
  context: RouteContext,
  method: "PUT" | "DELETE",
) {
  try {
    const { id } = await context.params;
    const headers = new Headers();

    if (method === "PUT") {
      headers.set(
        "Content-Type",
        request.headers.get("content-type") ?? "application/json",
      );
    }

    const response = await fetchBackendApi(
      `/api/products/${encodeURIComponent(id)}`,
      {
        method,
        headers,
        ...(method === "PUT" ? { body: await request.text() } : {}),
      },
    );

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

    console.error("Product proxy error:", error);

    return NextResponse.json(
      { message: "Unable to update product through the backend" },
      { status: 502 },
    );
  }
}

export async function PUT(request: Request, context: RouteContext) {
  return proxyProductRequest(request, context, "PUT");
}

export async function DELETE(request: Request, context: RouteContext) {
  return proxyProductRequest(request, context, "DELETE");
}
