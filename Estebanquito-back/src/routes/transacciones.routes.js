import { Router } from "express";
import { getTransacciones, createTransaccion } from "../controllers/transacciones.controller.js";

const router = Router();

router.get("/", getTransacciones);
router.post("/", createTransaccion);

export default router;
