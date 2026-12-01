import Window from "./Window";

// Orden desordenado, como en los calendarios de cartón.
const LAYOUT = [7, 15, 1, 22, 10, 18, 3, 12, 24, 5, 20, 9, 14, 2, 17, 11, 6, 23, 19, 8, 13, 4, 21, 16];

function Facade({ days, opened, today, onOpen, onLocked }) {
  const byDay = new Map(days.map((d) => [d.day, d]));

  return (
    <section className="building" aria-label="Las 24 ventanas del calendario">
      <div className="building__roof" aria-hidden="true" />
      <div className="building__facade">
        {LAYOUT.map((n) => {
          const day = byDay.get(n);
          if (!day) return null;
          return (
            <Window
              key={n}
              day={day}
              opened={opened.has(n)}
              isToday={n === today}
              onOpen={onOpen}
              onLocked={onLocked}
            />
          );
        })}
      </div>
      <div className="building__ground" aria-hidden="true" />
    </section>
  );
}

export default Facade;