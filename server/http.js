export function sendJson(res, { status, body }) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store"); // la respuesta cambia con la hora: nunca guardarla en caché
  res.end(JSON.stringify(body));
}