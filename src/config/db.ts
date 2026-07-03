import { Sequelize } from "sequelize";

const databaseUrl = process.env.DATBASE_URL;

if (databaseUrl === undefined) {
  throw Error("Database configuration is not available.");
}

const sequelize = new Sequelize(databaseUrl);

export default sequelize;
