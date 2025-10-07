import { Sequelize } from "sequelize";

// Database configuration
const sequelize = new Sequelize({
  database: process.env.DB_NAME || "todo_app",
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "4254",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "3306"),
  dialect: "mysql",
  logging: console.log, // Enable SQL query logging
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

// Test database connection
export const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export default sequelize;
