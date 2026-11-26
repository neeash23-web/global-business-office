
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import helmet from 'helmet'
import dotenv from 'dotenv'

import pool from './config/db.js'
import quoteRoutes from './routes/quoteRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import authRoutes from './routes/authRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

const isProduction = process.env.NODE_ENV === 'production'

// Validate production configuration
const CLIENT_URL = process.env.CLIENT_URL
  ?.trim()
  .replace(/\/+$/, '')

if (isProduction && !CLIENT_URL) {
  throw new Error(
    'CLIENT_URL must be configured in production.',
  )
}

// Trust the Render reverse proxy in production
if (isProduction) {
  app.set('trust proxy', 1)
}

// Security headers
app.use(helmet())

// Allowed frontend origins
const allowedOrigins = [
  CLIENT_URL,
  ...(!isProduction
    ? [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
      ]
    : []),
].filter(Boolean)

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header,
      // such as server-to-server requests.
      if (!origin) {
        return callback(null, true)
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true)
      }

      return callback(
        new Error('Origin not allowed by CORS.'),
      )
    },

    credentials: true,
    methods: [
      'GET',
      'POST',
      'PATCH',
      'PUT',
      'DELETE',
      'OPTIONS',
    ],
    allowedHeaders: [
      'Content-Type',
      'X-CSRF-Token',
    ],
  }),
)

// Request body parsing
app.use(express.json({ limit: '20kb' }))

// Cookie parsing
app.use(cookieParser())

// Welcome route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'GLOBAL BUSINESS OFFICE API is running.',
  })
})

// Backend health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'Healthy',
    message: 'Backend is working correctly.',
  })
})

// PostgreSQL connection test
// Available only during development
if (!isProduction) {
  app.get('/api/db-test', async (req, res) => {
    try {
      const result = await pool.query(
        'SELECT NOW() AS database_time',
      )

      res.status(200).json({
        success: true,
        message: 'PostgreSQL database connected successfully.',
        database: 'global_business_office',
        time: result.rows[0].database_time,
      })
    } catch (error) {
      console.error(
        'Database connection error:',
        error.message,
      )

      res.status(500).json({
        success: false,
        message: 'Database connection failed.',
      })
    }
  })
}

// Quote submission routes
app.use('/api/quotes', quoteRoutes)

// Authentication routes
app.use('/api/auth', authRoutes)

// Administration routes
app.use('/api/admin', adminRoutes)

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found.',
  })
})

// Handle errors
app.use((error, req, res, next) => {
  if (error.message === 'Origin not allowed by CORS.') {
    return res.status(403).json({
      success: false,
      message: 'This origin is not permitted to access the API.',
    })
  }

  console.error('Server error:', error.message)

  return res.status(500).json({
    success: false,
    message: 'An unexpected server error occurred.',
  })
})

// Start server
app.listen(PORT, () => {
  console.log(
    `GLOBAL BUSINESS OFFICE API running on port ${PORT}`,
  )

  console.log(
    `Environment: ${process.env.NODE_ENV || 'development'}`,
  )
})
