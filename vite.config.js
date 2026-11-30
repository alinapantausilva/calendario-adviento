import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { handleCalendarRequest } from "./server/handler.js";
import { sendJson } from "./server/http.js";
import { readLocalConfig } from "./server/local-config.js";

// Hace que `npm run dev` responda también a /api/calendar.
// Extra solo en desarrollo: ?fecha=2026-12-05 simula ese día.
function calendarApiDev() {
  return {
    name: "calendar-api-dev",
    configureServer(server) {
      server.middlewares.use("/api/calendar", (req, res) => {
        const env = loadEnv(server.config.mode, process.cwd(), "");
        const fakeDate = new URL(req.url, "http://localhost").searchParams.get("fecha");
        const now = fakeDate ? new Date(`${fakeDate}T12:00:00+01:00`) : new Date();

        sendJson(
          res,
          handleCalendarRequest({
            method: req.method,
            headers: req.headers,
            env: { ...env, CALENDAR_CONFIG: env.CALENDAR_CONFIG || readLocalConfig() },
            now,
          }),
        );
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), calendarApiDev()],
});