const dayFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  timeZone: "Europe/Madrid",
});

// "2026-12-06T23:00:00.000Z" → "7 de diciembre"
export function formatUnlockDay(iso) {
  return dayFormatter.format(new Date(iso));
}

const pad = (n) => String(n).padStart(2, "0");

// Milisegundos → "3 días y 4 h", o "04:12:09" si queda menos de un día.
export function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    const dayWord = days === 1 ? "día" : "días";
    return hours > 0 ? `${days} ${dayWord} y ${hours} h` : `${days} ${dayWord}`;
  }
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}