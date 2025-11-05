import mysql from "mysql2/promise";
import config from "./config.js";

// Mostrar los valores cargados (solo para depuración)
console.log(" Configuración MySQL:");
console.log({
    host: config.dbHost,
    user: config.dbUser,
    password: config.dbPassword ? "****" : "(vacío)",
    database: config.dbName,
    port: config.dbPort,
});

// Crear el pool de conexiones
const db = await mysql.createPool({
    host: config.dbHost,user: config.dbUser,
    password: config.dbPassword,
    database: config.dbName,
    port: config.dbPort,
});

console.log(" Conexión a MySQL establecida correctamente.");
export default db;
