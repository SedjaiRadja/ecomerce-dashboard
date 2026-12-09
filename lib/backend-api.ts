import { cookies } from "next/headers";

export class MissingAccessTokenError extends Error {
  constructor() {
    super("No access token found in the request cookies");
    this.name = "MissingAccessTokenError";
  }
}

export function getBackendUrl(): string {
  const backendUrl = process.env.NEXT_PUBLIC_BASE_URL;

  if (!backendUrl) {
    throw new Error("NEXT_PUBLIC_BASE_URL is not configured");
  }

  return backendUrl.replace(/\/+$/, "");
}

export async function fetchBackendApi(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const accessToken = (await cookies()).get("accessToken")?.value;

  if (!accessToken) {
    throw new MissingAccessTokenError();
  }

  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${accessToken}`);

  return fetch(`${getBackendUrl()}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
}
