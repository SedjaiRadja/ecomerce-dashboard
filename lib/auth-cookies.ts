export function getAuthCookieOptions(requestUrl: string, maxAge: number) {
  const secure = new URL(requestUrl).protocol === "https:";

  return {
    httpOnly: true,
    secure,
    sameSite: secure ? ("none" as const) : ("lax" as const),
    path: "/",
    maxAge,
  };
}

export function getCookieValue(
  setCookieHeaders: string[],
  cookieName: string,
): string | undefined {
  for (const header of setCookieHeaders) {
    const cookiePair = header.split(";", 1)[0];
    const separatorIndex = cookiePair.indexOf("=");

    if (
      separatorIndex > 0 &&
      cookiePair.slice(0, separatorIndex) === cookieName
    ) {
      return cookiePair.slice(separatorIndex + 1);
    }
  }

  return undefined;
}
