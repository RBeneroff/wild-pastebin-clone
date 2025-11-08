const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// test connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('db error:', err);
  } else {
    console.log('db connected successfully!');
  }
});

module.exports = pool;