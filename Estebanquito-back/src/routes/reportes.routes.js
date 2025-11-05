import { Router } from "express";
import { getReportes, getReporteByUsuario } from "../controllers/reportes.controller.js";

const router = Router();

router.get("/", getReportes);
router.get("/:usuario_id", getReporteByUsuario);

export default router;
