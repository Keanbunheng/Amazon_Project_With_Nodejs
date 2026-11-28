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

process.on('unhandledRejection', (err) => {
  // eslint-disable-next-line no-console
  console.error('UNHANDLED REJECTION! Shutting down...');
  server.close(() => {
    process.exit(1);
  });
});
