type ApiClientOptions = RequestInit & {
  params?: Record<string, string | number | boolean | undefined | null>;
};

const isServer = typeof window === "undefined";

const BASE_URL =
  (isServer ? process.env.BACKEND_URL : process.env.NEXT_PUBLIC_BACKEND_URL) ??
  "http://localhost:8000/api/v1";

export async function apiClient<T>(
  endpoint: string,
  options: ApiClientOptions = {},
): Promise<T> {
  const { params, headers, ...fetchOptions } = options;
  const isFormData = fetchOptions.body instanceof FormData;

  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  }

  const queryString = searchParams.toString();
  const separator = endpoint.includes("?") ? "&" : "?";
  const url = queryString
    ? `${BASE_URL}${endpoint}${separator}${queryString}`
    : `${BASE_URL}${endpoint}`;

  const requestHeaders = new Headers(headers);

  if (!isFormData && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  if (isServer && !requestHeaders.has("cookie")) {
    const { cookies } = await import("next/headers");
    const cookieHeader = (await cookies()).toString();
    if (cookieHeader) {
      requestHeaders.set("cookie", cookieHeader);
    }
  }

  const res = await fetch(url, {
    credentials: "include",
    ...fetchOptions,
    headers: requestHeaders,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      data?.message || `Request failed with status ${res.status}`,
    );
  }

  console.log("data", data);

  return data as T;
}
