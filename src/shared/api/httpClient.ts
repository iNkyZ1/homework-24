export class HttpError extends Error {
  status: number;
  data?: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.data = data;
  }
}

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL ?? "";

function joinUrl(baseUrl: string, path: string): string {
  const base = baseUrl.replace(/\/+$/, "");
  const p = path.replace(/^\/+/, "");
  return `${base}/${p}`;
}

async function tryParseJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function fetchJson<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const url = joinUrl(API_BASE_URL, path);

  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init.headers ?? {}),
    },
  });

  if (response.ok) {
    const data = (await tryParseJson(response)) as T;
    return data;
  }

  const errorData = await tryParseJson(response);
  const message =
    typeof errorData === "string"
      ? errorData
      : ((errorData as { message?: string } | null)?.message ??
        response.statusText);

  throw new HttpError(message || "Request failed", response.status, errorData);
}
