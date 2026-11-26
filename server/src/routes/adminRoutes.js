
import express from 'express'

import {
  getDashboardStats,
  getAllQuotes,
  updateQuoteStatus,
  getAllCustomers,
  getQuoteAuditHistory,
} from '../controllers/adminController.js'

import {
  authenticateAdmin,
} from '../middleware/authMiddleware.js'

import {
  doubleCsrfProtection,
} from '../middleware/csrfMiddleware.js'

const router = express.Router()

// Protect all administrator endpoints
router.use(
  authenticateAdmin,
  doubleCsrfProtection,
)

// Dashboard statistics
router.get('/dashboard', getDashboardStats)

// Retrieve all quote requests
router.get('/quotes', getAllQuotes)

// Update quote request status
router.patch('/quotes/:id/status', updateQuoteStatus)

// Retrieve all customers
router.get('/customers', getAllCustomers)

// Retrieve quote audit history
router.get('/audit-history', getQuoteAuditHistory)

export default router
