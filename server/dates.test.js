import { describe, expect, test } from "vitest";
import { unlockedDays } from "./dates.js";

describe("unlockedDays", () => {
  test("no hay nada desbloqueado antes de diciembre", () => {
    expect(unlockedDays(new Date("2026-11-30T22:59:59Z"), 2026)).toBe(0);
  });

  test("el día 1 se abre justo a medianoche de Madrid", () => {
    // 23:00 UTC del 30 de noviembre = 00:00 del 1 de diciembre en Madrid
    expect(unlockedDays(new Date("2026-11-30T23:00:00Z"), 2026)).toBe(1);
  });

  test("a mitad de mes cuenta los días que han pasado", () => {
    expect(unlockedDays(new Date("2026-12-15T10:00:00Z"), 2026)).toBe(15);
  });
});