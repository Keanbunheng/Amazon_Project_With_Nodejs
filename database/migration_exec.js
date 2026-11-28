/**
 * I need a js file to execute then it go to migrate my migration that exist.
 * example when I execute command node ./migration_exec.js socialnetwork up then it equal to i ran command
 * : cross-env DATABASE_URL=\"postgres://postgres:1234@localhost:5432/dbName\" npm run migrate
 *
 * But the socialnetwork as argument and replace it with table_name then execute and arg [up/down] refer to
 * up or down migration
 */
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import dotenv from 'dotenv';

dotenv.config({ path: './config.env' });

const [, , action] = process.argv;

if (!action || !['up', 'down'].includes(action)) {
  console.error('Usage: npm run migrate_db -- <up|down>');
  process.exit(1);
}

const host = process.env.HOST || 'localhost';
const port = process.env.PORT || '5432';
const user = process.env.USER || 'postgres';
const password = process.env.PASSWORD || '1234';
const dbName = process.env.DB || 'amazon_db';

const dbUrl = `postgres://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}/${encodeURIComponent(dbName)}`;

const binName =
  process.platform === 'win32' ? 'node-pg-migrate.cmd' : 'node-pg-migrate';
const binPath = path.resolve(process.cwd(), 'node_modules', '.bin', binName);

const migrationsDir = path.resolve(process.cwd(), 'database', 'migrations');
const args = [action, '-m', migrationsDir];

try {
  console.log(`Running "${action}" on database "${dbName}"...`);
  execFileSync(binPath, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: {
      ...process.env,
      DATABASE_URL: dbUrl,
    },
  });
} catch (error) {
  console.error(`Migration failed: ${error.message}`);
  process.exit(error.status || 1);
}
