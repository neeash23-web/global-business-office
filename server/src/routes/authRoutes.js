
import express from 'express'
import { rateLimit } from 'express-rate-limit'

import {
  loginAdmin,
  logoutAdmin,
  getCurrentAdmin,
  updateAdminProfile,
  changeAdminPassword,
} from '../controllers/authController.js'

import {
  authenticateAdmin,
} from '../middleware/authMiddleware.js'

import {
  generateCsrfToken,
  doubleCsrfProtection,
} from '../middleware/csrfMiddleware.js'

const router = express.Router()

// Limit repeated administrator login attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts. Please try again after 15 minutes.',
  },
})

// Check browser requests against the trusted frontend origin
const checkLoginOrigin = (req, res, next) => {
  const origin = req.get('origin')
  const allowedOrigin = process.env.CLIENT_URL

  if (!allowedOrigin || origin !== allowedOrigin) {
    return res.status(403).json({
      success: false,
      message: 'Request origin is not allowed.',
    })
  }

  next()
}

// Administrator login
router.post(
  '/login',
  checkLoginOrigin,
  loginLimiter,
  loginAdmin,
)

// Generate CSRF token
router.get(
  '/csrf-token',
  authenticateAdmin,
  (req, res) => {
    const csrfToken = generateCsrfToken(req, res)

    return res.status(200).json({
      success: true,
      csrfToken,
    })
  },
)

// Administrator logout
router.post(
  '/logout',
  authenticateAdmin,
  doubleCsrfProtection,
  logoutAdmin,
)

// Retrieve current administrator
router.get(
  '/me',
  authenticateAdmin,
  getCurrentAdmin,
)

// Update administrator profile
router.patch(
  '/profile',
  authenticateAdmin,
  doubleCsrfProtection,
  updateAdminProfile,
)

// Change administrator password
router.patch(
  '/change-password',
  authenticateAdmin,
  doubleCsrfProtection,
  changeAdminPassword,
)

export default router
