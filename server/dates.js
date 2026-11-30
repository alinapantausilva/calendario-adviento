export const TIME_ZONE = "Europe/Madrid";
export const TOTAL_DAYS = 24;

// Devuelve año, mes, día y hora de una fecha vista desde Madrid.
export function zonedParts(date, timeZone = TIME_ZONE) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type) => Number(parts.find((p) => p.type === type).value);

  return { year: get("year"), month: get("month"), day: get("day"), hour: get("hour"), minute: get("minute") };
}

// Cuántos días están desbloqueados en un momento dado (de 0 a 24).
export function unlockedDays(now, year, timeZone = TIME_ZONE) {
  const { year: y, month, day } = zonedParts(now, timeZone);

  if (y > year) return TOTAL_DAYS;            // ya pasó ese año: todo abierto
  if (y < year || month < 12) return 0;       // aún no es diciembre: nada abierto
  return Math.min(day, TOTAL_DAYS);           // diciembre: hasta hoy, máximo 24
}

// Instante exacto (en UTC) en que empiezan las 00:00 de ese día en Madrid.
export function zonedMidnightToUtc(year, month, day, timeZone = TIME_ZONE) {
  const guess = Date.UTC(year, month - 1, day);
  const p = zonedParts(new Date(guess), timeZone);
  const seenAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  const offset = seenAsUtc - guess;
  return new Date(guess - offset);
}

// Cuándo se desbloquea un día concreto de diciembre.
export function unlockDate(day, year, timeZone = TIME_ZONE) {
  return zonedMidnightToUtc(year, 12, day, timeZone);
}