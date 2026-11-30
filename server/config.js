import { TOTAL_DAYS } from "./dates.js";

export class ConfigError extends Error {}

const isText = (value) => typeof value === "string" && value.trim() !== "";
const isHttps = (value) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};

function parseDay(entry) {
  if (!Number.isInteger(entry?.day) || entry.day < 1 || entry.day > TOTAL_DAYS) {
    throw new ConfigError(`Hay un día con un número que no está entre 1 y ${TOTAL_DAYS}`);
  }
  if (!isText(entry.message)) throw new ConfigError(`Día ${entry.day}: falta el mensaje`);
  for (const field of ["image", "link"]) {
    if (entry[field] && !isHttps(entry[field])) {
      throw new ConfigError(`Día ${entry.day}: "${field}" tiene que empezar por https://`);
    }
  }
  return {
    day: entry.day,
    title: entry.title || undefined,
    message: entry.message.trim(),
    image: entry.image || undefined,
    link: entry.link || undefined,
    linkLabel: entry.linkLabel || undefined,
  };
}

export function parseCalendarConfig(raw) {
  if (!isText(raw)) throw new ConfigError("Falta la variable de entorno CALENDAR_CONFIG");

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new ConfigError("CALENDAR_CONFIG no es un JSON válido");
  }

  if (!Number.isInteger(data.year)) throw new ConfigError('Falta "year"');
  if (!Array.isArray(data.days) || data.days.length !== TOTAL_DAYS) {
    throw new ConfigError(`"days" tiene que tener exactamente ${TOTAL_DAYS} entradas`);
  }

  const days = data.days.map(parseDay);
  if (new Set(days.map((d) => d.day)).size !== TOTAL_DAYS) {
    throw new ConfigError("Hay algún día repetido");
  }

  return {
    title: data.title || "Calendario de adviento",
    to: data.to || undefined,
    from: data.from || undefined,
    year: data.year,
    days: days.sort((a, b) => a.day - b.day),
  };
}