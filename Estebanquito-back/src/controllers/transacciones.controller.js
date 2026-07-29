import db from "../database.js";

export const getTransacciones = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT t.*, u.nombre AS usuario
            FROM transacciones t
            JOIN usuarios u ON t.cuenta_id = u.id
            ORDER BY t.fecha DESC
        `);

        return res.json(rows);
    } catch (error) {
        console.error("Error al obtener transacciones:", error.message);
        return res.status(500).json({ message: "Error interno del servidor" });
    }
};

export const createTransaccion = async (req, res) => {
    const connection = await db.getConnection();

    try {
        const { cuenta_id, tipo, monto, cuenta_destino } = req.body;

        if (!cuenta_id || !tipo || monto === undefined) {
            return res.status(400).json({ message: "Faltan datos" });
        }

        const montoNum = parseFloat(monto);
        if (Number.isNaN(montoNum) || montoNum <= 0) {
            return res.status(400).json({ message: "Monto invalido" });
        }

        await connection.beginTransaction();

        const [origenRows] = await connection.query(
            "SELECT id, saldo, numero_cuenta FROM usuarios WHERE id = ? FOR UPDATE",
            [cuenta_id]
        );

        if (origenRows.length === 0) {
            await connection.rollback();
            return res.status(404).json({ message: "Cuenta origen no encontrada" });
        }

        const origen = origenRows[0];
        let saldoOrigen = parseFloat(origen.saldo);
        const numeroCuentaOrigen = origen.numero_cuenta;

        if (tipo === "deposito") {
            saldoOrigen += montoNum;

            await connection.query(
                "INSERT INTO transacciones (cuenta_id, tipo, monto, cuenta_origen) VALUES (?, ?, ?, ?)",
                [cuenta_id, "deposito", montoNum, numeroCuentaOrigen]
            );

            await connection.query("UPDATE usuarios SET saldo = ? WHERE id = ?", [
                saldoOrigen,
                cuenta_id,
            ]);

            await connection.commit();
            return res.status(201).json({
                message: "Deposito exitoso",
                nuevoSaldo: saldoOrigen,
            });
        }

        if (tipo === "retiro") {
            if (saldoOrigen < montoNum) {
                await connection.rollback();
                return res.status(400).json({ message: "Fondos insuficientes" });
            }

            saldoOrigen -= montoNum;

            await connection.query(
                "INSERT INTO transacciones (cuenta_id, tipo, monto, cuenta_origen) VALUES (?, ?, ?, ?)",
                [cuenta_id, "retiro", montoNum, numeroCuentaOrigen]
            );

            await connection.query("UPDATE usuarios SET saldo = ? WHERE id = ?", [
                saldoOrigen,
                cuenta_id,
            ]);

            await connection.commit();
            return res.status(201).json({
                message: "Retiro exitoso",
                nuevoSaldo: saldoOrigen,
            });
        }

        if (tipo === "transferencia") {
            if (!cuenta_destino) {
                await connection.rollback();
                return res.status(400).json({ message: "Debe indicar cuenta destino" });
            }

            if (numeroCuentaOrigen === cuenta_destino) {
                await connection.rollback();
                return res.status(400).json({ message: "No puede transferirse a si mismo" });
            }

            if (saldoOrigen < montoNum) {
                await connection.rollback();
                return res.status(400).json({ message: "Fondos insuficientes" });
            }

            const [destRows] = await connection.query(
                "SELECT id, saldo, numero_cuenta FROM usuarios WHERE numero_cuenta = ? FOR UPDATE",
                [cuenta_destino]
            );

            if (destRows.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: "Cuenta destino no encontrada" });
            }

            const destino = destRows[0];
            let saldoDestino = parseFloat(destino.saldo);

            saldoOrigen -= montoNum;
            saldoDestino += montoNum;

            await connection.query(
                "INSERT INTO transacciones (cuenta_id, tipo, monto, cuenta_origen, cuenta_destino) VALUES (?, 'transferencia', ?, ?, ?)",
                [cuenta_id, montoNum, numeroCuentaOrigen, cuenta_destino]
            );

            await connection.query(
                "INSERT INTO transacciones (cuenta_id, tipo, monto, cuenta_origen, cuenta_destino) VALUES (?, 'transferencia', ?, ?, ?)",
                [destino.id, montoNum, numeroCuentaOrigen, cuenta_destino]
            );

            await connection.query("UPDATE usuarios SET saldo = ? WHERE id = ?", [
                saldoOrigen,
                cuenta_id,
            ]);

            await connection.query("UPDATE usuarios SET saldo = ? WHERE id = ?", [
                saldoDestino,
                destino.id,
            ]);

            await connection.commit();
            return res.status(201).json({
                message: "Transferencia exitosa",
                nuevoSaldo: saldoOrigen,
            });
        }

        await connection.rollback();
        return res.status(400).json({ message: "Tipo de transaccion no valido" });
    } catch (error) {
        await connection.rollback();
        console.error("Error en createTransaccion:", error);
        return res.status(500).json({ message: "Error interno del servidor" });
    } finally {
        connection.release();
    }
};
