
import API_URL from '../../config/api'

// Retrieve a CSRF token for the authenticated administrator
export async function getCsrfToken() {
  const response = await fetch(
    `${API_URL}/api/auth/csrf-token`,
    {
      method: 'GET',
      credentials: 'include',
    },
  )

  const data = await response.json().catch(() => ({}))

  if (!response.ok || !data.success || !data.csrfToken) {
    throw new Error(
      data.message || 'Unable to retrieve security token.',
    )
  }

  return data.csrfToken
}

// Prepare headers for protected requests
export async function csrfHeaders() {
  const csrfToken = await getCsrfToken()

  return {
    'Content-Type': 'application/json',
    'X-CSRF-Token': csrfToken,
  }
}
