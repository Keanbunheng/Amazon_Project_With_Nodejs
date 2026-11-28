import pg from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import dotenv from 'dotenv';
import * as schema from '../app/models/index.js';

dotenv.config({ path: './config.env' });

const pool = new pg.Pool({
  host: process.env.HOST,
  port: Number(process.env.PORT) || 5432,
  database: process.env.DB,
  user: process.env.USER,
  password: String(process.env.PASSWORD ?? ''),
});

const db = drizzle(pool, { schema });

export { db, pool };
