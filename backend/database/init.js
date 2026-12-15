import pool from "../config/db.js";
import { readFileSync } from "node:fs";

async function initDatabase() {
  try {
    const sql = readFileSync(
      new URL("./schema.sql", import.meta.url),
      "utf8"
    );

    await pool.query(sql);

    console.log("All database tables created successfully");

    const result = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
    `);

    console.table(result.rows);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

initDatabase();