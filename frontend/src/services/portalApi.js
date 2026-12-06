import { API_BASE_URL } from "../config/api";
import { fallbackData } from "../data/fallbackData";

export async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const body = response.status === 204
    ? null
    : await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(body?.detail || "Não foi possível concluir a solicitação.");
  }

  return body;
}

export async function loadCollection(name) {
  try {
    return await requestJson(`/api/v1/${name}`);
  } catch {
    return fallbackData[name] || [];
  }
}

export async function loadProject(slug) {
  return requestJson(`/api/v1/projects/${encodeURIComponent(slug)}`);
}
