import { envSchema } from "./env.schema.js";
import "dotenv/config";

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Error en las variables de entorno:");

  // Mostrar errores con formato senior
  const pretty = parsed.error.issues
    .map((err) => `• ${err.path.join(".")}: ${err.message}`)
    .join("\n");

  console.error(pretty);

  process.exit(1);
}

export const env = parsed.data;
