import { useEffect, useMemo, useRef, useState } from "react";
import Facade from "./components/Facade";
import MessageDialog from "./components/MessageDialog";
import { useCalendar } from "./hooks/useCalendar";
import { useNow } from "./hooks/useNow";
import { useOpenedDays } from "./hooks/useOpenedDays";
import { formatCountdown, formatUnlockDay } from "./lib/format";

// Qué día de diciembre (1–24) es hoy en Madrid, o null si no estamos en adviento.
function todayInMadrid(epochMs, year) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date(epochMs));
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  const isAdvent = get("year") === year && get("month") === 12 && get("day") <= 24;
  return isAdvent ? get("day") : null;
}

function StatusLine({ data, remainingMs }) {
  if (data.preview) return <>Vista previa con todas las ventanas encendidas.</>;
  if (!data.nextUnlockAt) return <>Las 24 ventanas están encendidas. Feliz Navidad.</>;
  if (data.unlockedCount === 0) {
    return <>La primera ventana se enciende el 1 de diciembre. Faltan {formatCountdown(remainingMs)}.</>;
  }
  const lit =
    data.unlockedCount === 1 ? "Hay 1 ventana encendida" : `Hay ${data.unlockedCount} ventanas encendidas`;
  return (
    <>
      {lit}. La siguiente se enciende en <span className="tabular">{formatCountdown(remainingMs)}</span>.
    </>
  );
}

function Calendar({ data, clockSkew, reload }) {
  const { opened, markOpened } = useOpenedDays(data.year);
  const [selected, setSelected] = useState(null);
  const [hint, setHint] = useState("");
  const now = useNow() + clockSkew;
  const reloadedFor = useRef(null);

  const remainingMs = data.nextUnlockAt ? Date.parse(data.nextUnlockAt) - now : 0;
  const today = data.preview ? null : todayInMadrid(now, data.year);

  // A medianoche, pide de nuevo el calendario para encender la ventana nueva (solo una vez).
  useEffect(() => {
    if (data.nextUnlockAt && remainingMs <= 0 && reloadedFor.current !== data.nextUnlockAt) {
      reloadedFor.current = data.nextUnlockAt;
      const id = setTimeout(reload, 1500);
      return () => clearTimeout(id);
    }
  }, [data.nextUnlockAt, remainingMs, reload]);

  function handleOpen(day) {
    markOpened(day.day);
    setSelected(day);
    setHint("");
  }

  function handleLocked(day) {
    setHint(`La ventana ${day.day} se enciende el ${formatUnlockDay(day.unlocksAt)}.`);
  }

  return (
    <>
      <header className="intro">
        {data.to && <p className="intro__to">{data.to}</p>}
        <h1 className="intro__title">{data.title}</h1>
        <p className="intro__status">
          <StatusLine data={data} remainingMs={remainingMs} />
        </p>
      </header>

      <Facade days={data.days} opened={opened} today={today} onOpen={handleOpen} onLocked={handleLocked} />

      <p className="hint" role="status" aria-live="polite">
        {hint}
      </p>

      {data.from && <p className="signature">{data.from}</p>}

      <MessageDialog day={selected} onClose={() => setSelected(null)} />
    </>
  );
}

function App() {
  const { status, data, error, receivedAt, reload } = useCalendar();

  // Diferencia entre el reloj del servidor y el del navegador.
  const clockSkew = useMemo(() => (data ? Date.parse(data.serverTime) - receivedAt : 0), [data, receivedAt]);

  return (
    <main className="page">
      {status === "loading" && <p className="page__message">Encendiendo las luces…</p>}

      {status === "error" && (
        <div className="page__message" role="alert">
          <p>No se ha podido cargar el calendario: {error.message}.</p>
          {error.detail && <p className="page__detail">{error.detail}</p>}
          <button type="button" className="button" onClick={reload}>
            Volver a intentarlo
          </button>
        </div>
      )}

      {status === "ready" && <Calendar data={data} clockSkew={clockSkew} reload={reload} />}
    </main>
  );
}

export default App;