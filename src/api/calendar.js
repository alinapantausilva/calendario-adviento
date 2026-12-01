export async function fetchCalendar({ previewKey, fakeDate, signal } = {}) {
  const query = fakeDate ? `?fecha=${fakeDate}` : "";

  const res = await fetch(`/api/calendar${query}`, {
    headers: previewKey ? { "x-preview-key": previewKey } : {},
    signal,
  });

  let body = null;
  try {
    body = await res.json();
  } catch {
    // La respuesta no era JSON.
  }

  if (!res.ok || !body) {
    const error = new Error(body?.message ?? `La API respondió con el código ${res.status}`);
    error.detail = body?.detail;
    throw error;
  }
  return body;
}