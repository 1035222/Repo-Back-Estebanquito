import express from "express";
import cors from "cors";
import usuariosRoutes from "./routes/usuarios.routes.js";
import transaccionesRoutes from "./routes/transacciones.routes.js";
import prestamosRoutes from "./routes/prestamos.routes.js";
import reportesRoutes from "./routes/reportes.routes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas principales
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/transacciones", transaccionesRoutes);
app.use("/api/prestamos", prestamosRoutes);
app.use("/api/reportes", reportesRoutes);

export default app;
