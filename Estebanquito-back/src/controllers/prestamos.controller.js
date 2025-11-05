import db from "../database.js";


export const getPrestamos = async (req, res) => {
    const [rows] = await db.query("SELECT * FROM prestamos");
    res.json(rows);
};

export const createPrestamo = async (req, res) => {
    const { usuario_id, monto, plazo, estado } = req.body;
    await db.query("INSERT INTO prestamos (usuario_id, monto, plazo, estado, fecha_solicitud) VALUES (?, ?, ?, ?, NOW())",
    [usuario_id, monto, plazo, estado]);
    res.status(201).json({ message: "Préstamo registrado" });
};
