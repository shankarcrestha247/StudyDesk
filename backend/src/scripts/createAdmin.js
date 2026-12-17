// Run once:  npm run create-admin
// Admin accounts can only be created here, never from the website.
import bcrypt from "bcryptjs";
import pool, { ensureDatabase } from "../config/db.js";
import { createUsersTable } from "../models/userModel.js";

const NAME = "StudyDesk Admin";
const EMAIL = "admin123@gmail.com";
const PASSWORD = "Admin123";

async function run() {
  await ensureDatabase();
  await createUsersTable();
  const hash = await bcrypt.hash(PASSWORD, 10);
  await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email)
     DO UPDATE SET role = 'admin', password_hash = EXCLUDED.password_hash, name = EXCLUDED.name`,
    [NAME, EMAIL, hash],
  );
  console.log(`Admin ready -> ${EMAIL} / ${PASSWORD}`);
  await pool.end();
}

run().catch((error) => {
  console.error("Could not create admin:", error.message);
  process.exit(1);
});