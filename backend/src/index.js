import "dotenv/config";
import express from "express";
import cors from "cors";
import { initDB, pool } from "./db.js";
import contactsRouter from "./routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/contacts", contactsRouter);

async function waitForDB(retries = 10) {
  for (let i = retries; i > 0; i--) {
    try {
      await pool.query("SELECT 1");
      return true;
    } catch {
      console.log(`⏳ Esperando DB... (${i} intentos restantes)`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  throw new Error("No se pudo conectar a la base de datos");
}

waitForDB()
  .then(() => initDB())
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 API corriendo en puerto ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Error al iniciar:", err.message);
    process.exit(1);
  });
