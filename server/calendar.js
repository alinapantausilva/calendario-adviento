import { TOTAL_DAYS, unlockDate, unlockedDays } from "./dates.js";

// Los días bloqueados se envían SIN mensaje: solo el número y cuándo se abren.
export function buildCalendar(config, { now, preview = false }) {
  const unlockedCount = preview ? TOTAL_DAYS : unlockedDays(now, config.year);

  const days = config.days.map((entry) =>
    entry.day <= unlockedCount
      ? { ...entry, unlocked: true }
      : { day: entry.day, unlocked: false, unlocksAt: unlockDate(entry.day, config.year).toISOString() },
  );

  return {
    title: config.title,
    to: config.to,
    from: config.from,
    year: config.year,
    preview,
    unlockedCount,
    nextUnlockAt: unlockedCount < TOTAL_DAYS ? unlockDate(unlockedCount + 1, config.year).toISOString() : null,
    serverTime: now.toISOString(),
    days,
  };
}