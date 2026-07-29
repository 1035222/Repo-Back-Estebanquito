import db from "../database.js";

// Obtener todos los préstamos
export const getPrestamos = async (req, res) => {
    try {
    const [rows] = await db.query(`
        SELECT p.*, u.nombre AS usuario
        FROM prestamos p
        JOIN usuarios u ON p.usuario_id = u.id
        ORDER BY p.fecha_solicitud DESC
    `);
    res.json(rows);
} catch (error) {
    console.error("Error al obtener préstamos:", error.message);
    res.status(500).json({ message: "Error interno del servidor" });
}
};

// Crear préstamo y actualizar saldo
export const createPrestamo = async (req, res) => {
    const connection = await db.getConnection();
    try {
    const { usuario_id, monto, plazo } = req.body;

    if (!usuario_id || !monto || !plazo) {
        return res.status(400).json({ message: "Faltan datos del préstamo" });
    }

    // Configuración de interés (5%)
    const interes = 0.05;
    const deuda = parseFloat(monto) * (1 + interes);

    await connection.beginTransaction();

    // 1️ Registrar préstamo
    await connection.query(
        "INSERT INTO prestamos (usuario_id, monto, plazo, estado, fecha_solicitud) VALUES (?, ?, ?, 'aprobado', NOW())",
    [usuario_id, monto, plazo]
    );

    // 2️ Actualizar saldo del usuario (dinero entregado)
    await connection.query(
    "UPDATE usuarios SET saldo = saldo + ? WHERE id = ?",
    [monto, usuario_id]
    );

    await connection.commit();

    res.status(201).json({
    message: "Préstamo aprobado y registrado correctamente",
    deuda,
    });
} catch (error) {
    await connection.rollback();
    console.error("Error al crear préstamo:", error.message);
    res.status(500).json({ message: "Error interno del servidor" });
} finally {
    connection.release();
}
};
