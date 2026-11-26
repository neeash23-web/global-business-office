
import { doubleCsrf } from 'csrf-csrf'

const isProduction = process.env.NODE_ENV === 'production'

const {
  generateCsrfToken,
  doubleCsrfProtection,
} = doubleCsrf({
  getSecret: () => {
    if (!process.env.CSRF_SECRET) {
      throw new Error('CSRF_SECRET is not configured.')
    }

    return process.env.CSRF_SECRET
  },

  // Bind CSRF tokens to the administrator's JWT cookie.
  // Unauthenticated visitors use a separate anonymous identifier.
  getSessionIdentifier: (req) =>
    req.cookies?.gbo_admin_token || 'anonymous',

  // Use a secure cookie name in production.
  cookieName: isProduction
    ? '__Host-gbo_csrf'
    : 'gbo_csrf_token',

  // Cookie configuration for local and production environments.
  cookieOptions: {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/',
    maxAge: 8 * 60 * 60 * 1000,
  },

  ignoredMethods: ['GET', 'HEAD', 'OPTIONS'],

  getCsrfTokenFromRequest: (req) =>
    req.headers['x-csrf-token'],
})

export {
  generateCsrfToken,
  doubleCsrfProtection,
}
