const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? "http://localhost:8000/api/v1" : "");

export function getApiBaseUrl() { return API_BASE_URL.replace(/\\/$/, ""); }

export async function apiGet(path, {signal} = {}) {
  if (!API_BASE_URL) throw new Error("API não configurada. Defina VITE_API_BASE_URL no ambiente de publicação.");
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(typeof body.detail === "string" ? body.detail : `Falha ao consultar a API (HTTP ${response.status}).`);
  }
  return response.json();
}
