import mysql from "mysql2/promise";

const databaseUrl = process.env.DATABASE_URL;

export const db = databaseUrl
  ? mysql.createPool(databaseUrl)
  : mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "amazon_clone",
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: 10,
  });
