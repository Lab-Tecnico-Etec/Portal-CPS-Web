const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? "http://localhost:8000/api/v1" : "");

export function getApiBaseUrl() {
  return API_BASE_URL.replace(/\/$/, "");
}

export async function apiRequest(path, { signal, ...options } = {}) {
  if (!API_BASE_URL) {
    throw new Error("API não configurada. Defina VITE_API_BASE_URL no ambiente de publicação.");
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
    signal,
  });
  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detail = body.detail;
    const message = typeof detail === "string"
      ? detail
      : Array.isArray(detail)
        ? detail.map(item => item.msg).filter(Boolean).join(" ")
        : `Falha na comunicação com a API (HTTP ${response.status}).`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return body;
}

export function apiGet(path, { signal } = {}) {
  return apiRequest(path, { method: "GET", signal });
}
