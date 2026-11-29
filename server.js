import { pool } from './database/db.js';
import app from './app.js';

process.on('uncaughtException', (err) => {
  console.log('Error Exception point: ', err);

  console.log('UNCAUGHT EXCEPTION 🔥 Shutting down...');
  console.log(err.name, err.message);
  process.exit(1);
});
const port = 3000;
const server = app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`App running on port ${port}...`);
});
pool
  .query('SELECT 1;')
  .then(() => {
    // eslint-disable-next-line no-console
    console.log('Database connected successfully.');
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('Database connection failed:', err);
    process.exit(1);
  });
pool.on('error', (err) => {
  // eslint-disable-next-line no-console
  console.error('Unexpected error on idle PostgreSQL client:', err);
  server.close(() => {
    process.exit(1);
  });
});
process.on('unhandledRejection', (err) => {
  // eslint-disable-next-line no-console
  console.error('UNHANDLED REJECTION! Shutting down...');
  server.close(() => {
    process.exit(1);
  });
});
