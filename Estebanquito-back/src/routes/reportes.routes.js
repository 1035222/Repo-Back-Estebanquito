import { Router } from "express";
import { getReporteByUsuario } from "../controllers/reportes.controller.js";

const router = Router();

// Reporte financiero por usuario
router.get("/:usuario_id", getReporteByUsuario);

export default router;
