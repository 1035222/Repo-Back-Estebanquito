import { Router } from "express";
import { getPrestamos, createPrestamo } from "../controllers/prestamos.controller.js";

const router = Router();

router.get("/", getPrestamos);
router.post("/", createPrestamo);

export default router;
