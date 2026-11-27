const port = 3000;
const { pool, db } = require('./utils/db');
const app = require('./app');

const server = app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});

pool.on('error', (err) => {
  console.error('Unexpected idle client error:', err);
});
pool.query('SELECT 1;').then(() => {
  console.log('Database Connection Successfully');
});
