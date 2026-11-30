import { createHash, timingSafeEqual } from "node:crypto";
import { buildCalendar } from "./calendar.js";
import { ConfigError, parseCalendarConfig } from "./config.js";

// Compara la clave de vista previa sin dar pistas por el tiempo de respuesta.
function isValidPreviewKey(received, expected) {
  if (!received || !expected) return false;
  const a = createHash("sha256").update(String(received)).digest();
  const b = createHash("sha256").update(String(expected)).digest();
  return timingSafeEqual(a, b);
}

export function handleCalendarRequest({ method, headers = {}, env = {}, now = new Date() }) {
  if (method !== "GET") {
    return { status: 405, body: { message: "Este endpoint solo acepta GET" } };
  }

  let config;
  try {
    config = parseCalendarConfig(env.CALENDAR_CONFIG);
  } catch (error) {
    if (!(error instanceof ConfigError)) throw error;
    console.error(`[calendar] ${error.message}`);
    return { status: 500, body: { message: "El calendario no está bien configurado", detail: error.message } };
  }

  const previewHeader = headers["x-preview-key"];
  const preview = isValidPreviewKey(previewHeader, env.PREVIEW_KEY);
  if (previewHeader && !preview) {
    return { status: 401, body: { message: "La clave de vista previa no es correcta" } };
  }

  return { status: 200, body: buildCalendar(config, { now, preview }) };
}