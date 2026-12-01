import { useCallback, useState } from "react";

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    return new Set(Array.isArray(value) ? value : []);
  } catch {
    return new Set();
  }
}

export function useOpenedDays(year) {
  const key = `adviento:${year}:abiertas`;
  const [opened, setOpened] = useState(() => load(key));

  const markOpened = useCallback(
    (day) => {
      setOpened((prev) => {
        if (prev.has(day)) return prev;
        const next = new Set(prev).add(day);
        try {
          localStorage.setItem(key, JSON.stringify([...next]));
        } catch {
          // Sin almacenamiento (modo privado): se verá abierta solo en esta visita.
        }
        return next;
      });
    },
    [key],
  );

  return { opened, markOpened };
}