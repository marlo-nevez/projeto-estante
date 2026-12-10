import { Sequelize } from "sequelize";

const usarSsl = process.env.DB_SSL === "true";

export const sequelize = new Sequelize(
  process.env.DB_NAME || "estante",
  process.env.DB_USER || "root",
  process.env._DB_PASSWORD || "",
  {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    dialect: "mysql",
    logging: false,
    dialectOptions: usarSsl
      ? { ssl: certificado ? { ca: certificado } : {} }
      : {},
  },
);
