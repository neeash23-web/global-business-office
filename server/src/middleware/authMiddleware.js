
import jwt from 'jsonwebtoken'
import pool from '../config/db.js'

const COOKIE_NAME = 'gbo_admin_token'

// ==========================================
// VERIFY ADMINISTRATOR AUTHENTICATION
// ==========================================

export const authenticateAdmin = async (req, res, next) => {
  try {
    const token = req.cookies?.[COOKIE_NAME]

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please log in.',
      })
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not configured.')
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
    )

    const result = await pool.query(
      `SELECT admin_id, full_name, email, role
       FROM administrators
       WHERE admin_id = $1
       AND is_active = TRUE`,
      [decoded.adminId],
    )

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Administrator account is unavailable.',
      })
    }

    req.admin = result.rows[0]

    next()
  } catch (error) {
    if (
      error.name === 'JsonWebTokenError' ||
      error.name === 'TokenExpiredError'
    ) {
      return res.status(401).json({
        success: false,
        message: 'Your session is invalid or has expired. Please log in again.',
      })
    }

    console.error('Authentication error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to verify authentication.',
    })
  }
}
