import { handleCalendarRequest } from "../server/handler.js";
import { sendJson } from "../server/http.js";

export default function handler(req, res) {
  const result = handleCalendarRequest({
    method: req.method,
    headers: req.headers,
    env: process.env,
    now: new Date(),
  });
  sendJson(res, result);
}