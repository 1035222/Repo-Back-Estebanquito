import { Router } from "express";
import { getUsuarios, loginUsuario } from "../controllers/usuarios.controller.js";

const router = Router();

// Obtener todos los usuarios
router.get("/", getUsuarios);

// Login del usuario
router.post("/login", loginUsuario);

export default router;
