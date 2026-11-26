
import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

const isProduction = process.env.NODE_ENV === 'production'

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,

  // Require encrypted connections in production.
  ...(isProduction && {
    ssl: {
      rejectUnauthorized: true,
    },
  }),
})

pool.on('error', (error) => {
  console.error('Unexpected database error:', error.message)
})

export default pool
