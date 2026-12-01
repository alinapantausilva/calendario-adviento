import { useEffect, useRef } from "react";

// <dialog> nativo: se cierra con Escape y gestiona el foco sin librerías.
function MessageDialog({ day, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (day && !dialog.open) dialog.showModal();
    if (!day && dialog.open) dialog.close();
  }, [day]);

  function handleClick(event) {
    // Clic en el fondo oscuro = cerrar.
    if (event.target === ref.current) ref.current.close();
  }

  return (
    <dialog ref={ref} className="letter" onClose={onClose} onClick={handleClick} aria-labelledby="letter-heading">
      {day && (
        <article className="letter__card">
          <header className="letter__header">
            <p className="letter__day" id="letter-heading">
              <span className="letter__day-number">{day.day}</span> {day.title ?? "de diciembre"}
            </p>
          </header>

          {day.image && (
            <img className="letter__image" src={day.image} alt={`Foto del ${day.day} de diciembre`} loading="lazy" />
          )}

          <p className="letter__message">{day.message}</p>

          <footer className="letter__actions">
            {day.link && (
              <a className="button button--light" href={day.link} target="_blank" rel="noreferrer">
                {day.linkLabel ?? "Abrir el enlace"}
              </a>
            )}
            <button type="button" className="button" onClick={() => ref.current.close()} autoFocus>
              Cerrar
            </button>
          </footer>
        </article>
      )}
    </dialog>
  );
}

export default MessageDialog;