import { existsSync, readFileSync } from "node:fs";

// En local: usa messages.local.json si existe; si no, el de ejemplo.
export function readLocalConfig() {
  const file = existsSync("messages.local.json") ? "messages.local.json" : "messages.example.json";
  return readFileSync(file, "utf8");
}