// Build para Vercel: genera public/content.js desde content/*.json
// y, si Tina Cloud está configurado, compila el editor en public/admin.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";

const site = JSON.parse(readFileSync("content/site.json", "utf8"));
if (existsSync("content/fonts.json")) site.fonts = JSON.parse(readFileSync("content/fonts.json", "utf8"));
const json = JSON.stringify(site).replace(/</g, "\\u003c");
writeFileSync("public/content.js", "/* Generado desde content/site.json — editar en /admin */\nwindow.AVIART_CONTENT = " + json + ";\n");
console.log("✓ public/content.js generado");

if (process.env.TINA_CLIENT_ID && process.env.TINA_TOKEN) {
  try {
    execSync("npx tinacms build", { stdio: "inherit" });
    console.log("✓ Editor Tina compilado en /admin");
  } catch (e) {
    // El sitio se publica aunque el editor falle; el error queda en el log de Vercel.
    console.error("✗ No se pudo compilar el editor Tina (ver mensajes arriba). El sitio se publica sin /admin.");
  }
} else {
  console.warn("⚠ TINA_CLIENT_ID / TINA_TOKEN no configurados: se publica el sitio sin /admin.");
}
