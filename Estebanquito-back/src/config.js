import dotenv from "dotenv";
dotenv.config();

const config = {
    port: process.env.PORT || 3000, 
    dbHost: process.env.DB_HOST,
    dbPort: process.env.DB_PORT,
    dbUser: process.env.DB_USER,
    dbPassword: process.env.DB_PASSWORD,
    dbName: process.env.DB_NAME
};

export default config;
