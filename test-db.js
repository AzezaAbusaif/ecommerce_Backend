require("dotenv").config();
const pool = require("./config/database"); 

async function testDatabaseConnection() {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");
    console.log("Database connected successfully");
    console.log("Current Database Time:", result.rows[0]);
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
}

testDatabaseConnection();