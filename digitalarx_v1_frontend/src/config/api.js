import { queryOptions } from "@tanstack/react-query";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export async function apiFetch(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const body = await response.json();
      if (body?.error) {
        message = body.error;
      }
    } catch {
      // Ignore JSON parse errors on non-JSON error responses
    }
    throw new Error(message);
  }

  return response.json();
}

export function fetchAboutOffices() {
  return apiFetch("/about");
}

export function fetchAboutOfficeById(id) {
  return apiFetch(`/about/${id}`);
}

export const aboutOfficesQueryOptions = queryOptions({
  queryKey: ["about"],
  queryFn: fetchAboutOffices,
});

export function aboutOfficeByIdQueryOptions(id) {
  return queryOptions({
    queryKey: ["about", id],
    queryFn: () => fetchAboutOfficeById(id),
    enabled: Boolean(id),
  });
}
