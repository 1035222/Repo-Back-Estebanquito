import { Router } from "express";
import {
    getTransacciones,
    createTransaccion
} from "../controllers/transacciones.controller.js";

const router = Router();

// Obtener todas las transacciones
router.get("/", getTransacciones);

// Crear transacción (depósito, retiro o transferencia)
router.post("/", createTransaccion);

export default router;
