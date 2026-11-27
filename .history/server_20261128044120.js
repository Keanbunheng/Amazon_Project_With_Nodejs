// import { pool } from './database/db';
import app from './app.js';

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

// pool.on('error', (err) => {
//   console.error('Unexpected idle client error:', err);
// });
// pool.query('SELECT 1;').then(() => {
//   console.log('Database Connection Successfully');
// });
