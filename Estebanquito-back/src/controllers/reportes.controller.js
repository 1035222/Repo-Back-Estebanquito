import db from "../database.js";

// 🔹 Reporte financiero por usuario
export const getReporteByUsuario = async (req, res) => {
    try {
    const usuario_id = req.params.usuario_id;

    // 1️ Ingresos: depósitos + préstamos
    const [ingresosRows] = await db.query(`
        SELECT
        COALESCE(SUM(monto), 0) AS ingresos
        FROM transacciones
        WHERE cuenta_id = ? AND tipo IN ('Depósito')
        `, [usuario_id]);

    const [prestamosRows] = await db.query(`
        SELECT
        COALESCE(SUM(monto), 0) AS prestamos
        FROM prestamos
        WHERE usuario_id = ? AND estado = 'aprobado'
    `, [usuario_id]);

    // 2️ Egresos: retiros + transferencias
    const [egresosRows] = await db.query(`
    SELECT
    COALESCE(SUM(monto), 0) AS egresos
    FROM transacciones
    WHERE cuenta_id = ? AND tipo IN ('Retiro', 'Transferencia')
    `, [usuario_id]);

    // 3️ Deudas: préstamos pendientes (con interés 5%)
    const [deudasRows] = await db.query(`
    SELECT
    COALESCE(SUM(monto * 1.05), 0) AS deudas
    FROM prestamos
    WHERE usuario_id = ? AND estado = 'aprobado'
    `, [usuario_id]);

    const ingresos = parseFloat(ingresosRows[0].ingresos) + parseFloat(prestamosRows[0].prestamos);
    const egresos = parseFloat(egresosRows[0].egresos);
    const deudas = parseFloat(deudasRows[0].deudas);
    const balance = ingresos - egresos - deudas;

    res.json({
    ingresos,
    egresos,
    deudas,
    balance,
    });
} catch (error) {
    console.error("Error al generar reporte:", error.message);
    res.status(500).json({ message: "Error interno del servidor" });
}
};
