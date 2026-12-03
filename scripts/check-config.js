import { ConfigError, parseCalendarConfig } from "../server/config.js";
import { readLocalConfig } from "../server/local-config.js";

const raw = readLocalConfig();

try {
  const config = parseCalendarConfig(raw);
  console.log(`✔ Mensajes válidos: ${config.days.length} días, año ${config.year}.\n`);
  console.log("Copia esta línea como valor de CALENDAR_CONFIG en Vercel:\n");
  console.log(JSON.stringify(JSON.parse(raw)));
} catch (error) {
  if (!(error instanceof ConfigError)) throw error;
  console.error(`✘ ${error.message}`);
  process.exit(1);
}