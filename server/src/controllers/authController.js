
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import pool from '../config/db.js'
import { generateCsrfToken } from '../middleware/csrfMiddleware.js'

const COOKIE_NAME = 'gbo_admin_token'
const TOKEN_DURATION = 8 * 60 * 60 * 1000

// Shared cookie settings
const baseCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite:
    process.env.NODE_ENV === 'production'
      ? 'none'
      : 'lax',
  path: '/',
})

// Authentication cookie settings
const cookieOptions = () => ({
  ...baseCookieOptions(),
  maxAge: TOKEN_DURATION,
})

// Administrator login
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your email and password.',
      })
    }

    const cleanEmail = email.trim().toLowerCase()

    if (cleanEmail.length > 150 || password.length > 128) {
      return res.status(400).json({
        success: false,
        message: 'Invalid login details.',
      })
    }

    const result = await pool.query(
      `SELECT admin_id, full_name, email, password_hash, role
       FROM administrators
       WHERE email = $1
       AND is_active = TRUE`,
      [cleanEmail],
    )

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    const admin = result.rows[0]

    const passwordMatches = await bcrypt.compare(
      password,
      admin.password_hash,
    )

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not configured.')
    }

    const token = jwt.sign(
      {
        adminId: admin.admin_id,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '8h',
      },
    )

    res.cookie(COOKIE_NAME, token, cookieOptions())

    // Make the newly issued token available to CSRF generation
    req.cookies = {
      ...req.cookies,
      [COOKIE_NAME]: token,
    }

    const csrfToken = generateCsrfToken(req, res)

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      csrfToken,
      admin: {
        adminId: admin.admin_id,
        fullName: admin.full_name,
        email: admin.email,
        role: admin.role,
      },
    })
  } catch (error) {
    console.error('Administrator login error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to process login at this time.',
    })
  }
}

// Administrator logout
export const logoutAdmin = (req, res) => {
  res.clearCookie(
    COOKIE_NAME,
    baseCookieOptions(),
  )

  return res.status(200).json({
    success: true,
    message: 'Logout successful.',
  })
}

// Retrieve current administrator
export const getCurrentAdmin = (req, res) => {
  return res.status(200).json({
    success: true,
    admin: {
      adminId: req.admin.admin_id,
      fullName: req.admin.full_name,
      email: req.admin.email,
      role: req.admin.role,
    },
  })
}

// Update administrator profile
export const updateAdminProfile = async (req, res) => {
  try {
    const { fullName, email } = req.body

    if (
      typeof fullName !== 'string' ||
      typeof email !== 'string' ||
      !fullName.trim() ||
      !email.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your full name and email address.',
      })
    }

    const cleanName = fullName.trim()
    const cleanEmail = email.trim().toLowerCase()

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (cleanName.length > 150) {
      return res.status(400).json({
        success: false,
        message: 'Full name must not exceed 150 characters.',
      })
    }

    if (
      cleanEmail.length > 150 ||
      !emailPattern.test(cleanEmail)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      })
    }

    const result = await pool.query(
      `UPDATE administrators
       SET full_name = $1,
           email = $2,
           updated_at = CURRENT_TIMESTAMP
       WHERE admin_id = $3
       AND is_active = TRUE
       RETURNING admin_id, full_name, email, role`,
      [
        cleanName,
        cleanEmail,
        req.admin.admin_id,
      ],
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Administrator account not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Administrator profile updated successfully.',
      admin: {
        adminId: result.rows[0].admin_id,
        fullName: result.rows[0].full_name,
        email: result.rows[0].email,
        role: result.rows[0].role,
      },
    })
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'This email address is already being used.',
      })
    }

    console.error('Profile update error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to update administrator profile.',
    })
  }
}

// Change administrator password
export const changeAdminPassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body

    if (
      typeof currentPassword !== 'string' ||
      typeof newPassword !== 'string' ||
      !currentPassword ||
      !newPassword
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your current and new passwords.',
      })
    }

    if (
      currentPassword.length > 128 ||
      newPassword.length > 128
    ) {
      return res.status(400).json({
        success: false,
        message: 'Password must not exceed 128 characters.',
      })
    }

    if (newPassword.length < 12) {
      return res.status(400).json({
        success: false,
        message: 'Your new password must contain at least 12 characters.',
      })
    }

    const result = await pool.query(
      `SELECT password_hash
       FROM administrators
       WHERE admin_id = $1
       AND is_active = TRUE`,
      [req.admin.admin_id],
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Administrator account not found.',
      })
    }

    const passwordMatches = await bcrypt.compare(
      currentPassword,
      result.rows[0].password_hash,
    )

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Your current password is incorrect.',
      })
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Your new password must be different from your current password.',
      })
    }

    const newPasswordHash = await bcrypt.hash(
      newPassword,
      12,
    )

    await pool.query(
      `UPDATE administrators
       SET password_hash = $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE admin_id = $2`,
      [
        newPasswordHash,
        req.admin.admin_id,
      ],
    )

    return res.status(200).json({
      success: true,
      message: 'Your password has been changed successfully. Please log in again using your new password.',
    })
  } catch (error) {
    console.error('Password change error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to change your password at this time.',
    })
  }
}
