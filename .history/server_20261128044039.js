// import { pool } from './database/db';
import app from './app';

const port = 3000;
const server = app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});

// pool.on('error', (err) => {
//   console.error('Unexpected idle client error:', err);
// });
// pool.query('SELECT 1;').then(() => {
//   console.log('Database Connection Successfully');
// });
