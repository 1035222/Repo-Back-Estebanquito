import db from "../database.js";


export const getTransacciones = async (req, res) => {
    const [rows] = await db.query("SELECT * FROM transacciones");
    res.json(rows);
};

export const createTransaccion = async (req, res) => {
    const { cuenta_id, tipo, monto } = req.body;
    await db.query("INSERT INTO transacciones (cuenta_id, tipo, monto) VALUES (?, ?, ?)", [cuenta_id, tipo, monto]);
    res.status(201).json({ message: "Transacción registrada" });
};
