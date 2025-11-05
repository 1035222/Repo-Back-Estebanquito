import db from "../database.js";


export const getReportes = async (req, res) => {
    const [rows] = await db.query("SELECT * FROM reportes");
    res.json(rows);
};

export const getReporteByUsuario = async (req, res) => {
    const [rows] = await db.query("SELECT * FROM reportes WHERE usuario_id = ?", [req.params.usuario_id]);
    res.json(rows[0]);
};
