import { useEffect, useRef, useState } from "react";
import { formatUnlockDay } from "../lib/format";

const OPEN_ANIMATION_MS = 700;
const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

function describe(day, state) {
  if (state === "locked") return `Día ${day.day}, se enciende el ${formatUnlockDay(day.unlocksAt)}`;
  if (state === "ready") return `Día ${day.day}, lista para abrir`;
  return `Día ${day.day}, ya abierta. Volver a leer`;
}

function Window({ day, opened, isToday, onOpen, onLocked }) {
  const [opening, setOpening] = useState(false);
  const [shaking, setShaking] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const state = !day.unlocked ? "locked" : opened ? "opened" : "ready";

  function handleClick() {
    if (state === "locked") {
      setShaking(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setShaking(false), 450);
      onLocked(day);
      return;
    }
    if (state === "opened") {
      onOpen(day);
      return;
    }
    if (opening) return;
    // Primero se abren las contraventanas y después aparece la carta.
    setOpening(true);
    timer.current = setTimeout(
      () => {
        setOpening(false);
        onOpen(day);
      },
      prefersReducedMotion() ? 0 : OPEN_ANIMATION_MS,
    );
  }

  const className = [
    "window",
    `window--${state}`,
    opening && "window--opening",
    isToday && "window--today",
    shaking && "window--shake",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      aria-label={describe(day, state)}
      aria-disabled={state === "locked" || undefined}
    >
      <span className="window__room" aria-hidden="true">
        <span className="window__room-number">{day.day}</span>
      </span>
      <span className="window__shutter window__shutter--left" aria-hidden="true" />
      <span className="window__shutter window__shutter--right" aria-hidden="true" />
      <span className="window__number" aria-hidden="true">
        {day.day}
      </span>
    </button>
  );
}

export default Window;