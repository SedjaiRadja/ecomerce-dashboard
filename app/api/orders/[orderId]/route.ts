import { NextResponse } from "next/server";
import {
  fetchBackendApi,
  MissingAccessTokenError,
} from "@/lib/backend-api";

type RouteContext = {
  params: Promise<{ orderId: string }>;
};

async function proxyOrderRequest(
  request: Request,
  context: RouteContext,
  method: "PUT" | "DELETE",
) {
  try {
    const { orderId } = await context.params;
    const headers = new Headers();
    const contentType = request.headers.get("content-type");

    if (contentType) {
      headers.set("Content-Type", contentType);
    }

    const response = await fetchBackendApi(
      `/api/orders/${encodeURIComponent(orderId)}`,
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

    console.error("Order proxy error:", error);

    return NextResponse.json(
      { message: "Unable to update the order through the backend" },
      { status: 502 },
    );
  }
}

export async function PUT(request: Request, context: RouteContext) {
  return proxyOrderRequest(request, context, "PUT");
}

export async function DELETE(request: Request, context: RouteContext) {
  return proxyOrderRequest(request, context, "DELETE");
}
