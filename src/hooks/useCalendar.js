import { useCallback, useEffect, useState } from "react";
import { fetchCalendar } from "../api/calendar";

function readUrlOptions() {
  const params = new URLSearchParams(window.location.search);
  return {
    previewKey: params.get("preview") ?? undefined,
    // ?fecha= solo en desarrollo; en producción la API lo ignora.
    fakeDate: import.meta.env.DEV ? (params.get("fecha") ?? undefined) : undefined,
  };
}

export function useCalendar() {
  const [state, setState] = useState({ status: "loading", data: null, error: null, receivedAt: 0 });
  const [reloadCount, setReloadCount] = useState(0);
  const reload = useCallback(() => setReloadCount((n) => n + 1), []);

  useEffect(() => {
    const controller = new AbortController();

    fetchCalendar({ ...readUrlOptions(), signal: controller.signal })
      .then((data) => setState({ status: "ready", data, error: null, receivedAt: Date.now() }))
      .catch((error) => {
        if (error.name === "AbortError") return;
        setState((prev) => ({ ...prev, status: prev.data ? "ready" : "error", error }));
      });

    return () => controller.abort();
  }, [reloadCount]);

  return { ...state, reload };
}