import { Router } from "express";
import { getUsuarios, loginUsuario, getUsuarioById } from "../controllers/usuarios.controller.js"; // 👈 aquí añadimos getUsuarioById

const router = Router();

// Obtener todos los usuarios
router.get("/", getUsuarios);

// Login del usuario
router.post("/login", loginUsuario);

// Obtener usuario por ID
router.get("/:id", getUsuarioById);

export default router;
