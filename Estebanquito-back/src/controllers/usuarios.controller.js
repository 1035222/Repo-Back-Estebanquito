import db from "../database.js";

export const getUsuarios = async (req, res) => {
    try {
    console.log(" Intentando obtener usuarios...");
    const [rows] = await db.query("SELECT * FROM usuarios");
    res.json(rows);
} catch (error) {
    console.error(" Error al obtener usuarios:", error.message);
    res.status(500).json({
        message: "Error interno del servidor",
        error: error.message,
    });
}
};

export const loginUsuario = async (req, res) => {
    try {
    const { email, contrasena } = req.body;
    console.log(" Intentando login con:", email);

    const [rows] = await db.query(
        "SELECT * FROM usuarios WHERE email = ? AND contrasena = ?",
        [email, contrasena]
    );

    if (rows.length > 0) {
        res.json(rows[0]);
    } else {
        res.status(401).json({ message: "Credenciales inválidas" });
    }
} catch (error) {
    console.error(" Error en login:", error.message);
    res.status(500).json({
        message: "Error interno del servidor",
        error: error.message,
    });
}

};
export const getUsuarioById = async (req, res) => {
    try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM usuarios WHERE id = ?", [id]);
    if (rows.length === 0) {
        return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.json(rows[0]);
    } catch (error) {
    console.error("Error al obtener usuario por ID:", error.message);
    res.status(500).json({ message: "Error interno del servidor" });
    }
};
