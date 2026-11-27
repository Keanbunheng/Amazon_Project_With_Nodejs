import pg from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import dotenv from 'dotenv';
dotenv.config({ path: './config.env' });

const pool = new pg.Pool({
  host: process.env.HOST,
  port: Number(process.env.PORT) || 5432,
  database: process.env.DB,
  user: process.env.USER,
  password: String(process.env.PASSWORD ?? ''),
});
const db = drizzle({ client: pool });
module.exports = { db, pool };
