
const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }

    return entities[character]
  })

const emailLayout = (heading, content) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:30px;background:#f1f5f9;font-family:Arial,sans-serif;color:#334155;">
  <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;">
    <div style="background:#102B4E;padding:28px;text-align:center;">
      <h1 style="margin:0;color:#ffffff;font-size:22px;">
        GLOBAL BUSINESS OFFICE, LLC
      </h1>
      <p style="margin:8px 0 0;color:#bfdbfe;font-size:13px;">
        Professional Cleaning Services
      </p>
    </div>

    <div style="padding:30px;">
      <h2 style="color:#102B4E;margin-top:0;">${heading}</h2>
      ${content}
    </div>

    <div style="background:#f8fafc;padding:22px;text-align:center;font-size:12px;color:#64748b;">
      <p>GLOBAL BUSINESS OFFICE, LLC</p>
      <p>Omaha, Nebraska, USA</p>
      <p>globalbusinessoffice@gmail.com</p>
      <p>&copy; ${new Date().getFullYear()} All rights reserved.</p>
    </div>
  </div>
</body>
</html>
`

const detailsTable = (quote) => {
  const fields = [
    ['Customer', quote.full_name],
    ['Email', quote.email],
    ['Phone', quote.phone],
    ['Service', quote.service_name],
    ['Property Type', quote.property_type],
    ['Preferred Date', quote.preferred_date],
    ['Message', quote.message],
  ]

  return `
    <table style="width:100%;border-collapse:collapse;margin-top:20px;">
      ${fields.map(([label, value]) => `
        <tr>
          <td style="padding:12px;border-bottom:1px solid #e2e8f0;font-weight:bold;color:#102B4E;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:12px;border-bottom:1px solid #e2e8f0;">
            ${escapeHtml(value || 'Not provided')}
          </td>
        </tr>
      `).join('')}
    </table>
  `
}

// Email sent to the business
export const buildBusinessQuoteEmail = (quote) => ({
  subject: `New Quote Request - ${quote.full_name}`,
  text: `
A new quote request has been received.

Customer: ${quote.full_name}
Email: ${quote.email}
Phone: ${quote.phone || 'Not provided'}
Service: ${quote.service_name}
Property Type: ${quote.property_type || 'Not provided'}
Preferred Date: ${quote.preferred_date || 'Not provided'}
Message: ${quote.message || 'No message provided'}
  `,
  html: emailLayout(
    'New Quote Request Received',
    `
      <p>A customer has submitted a new quote request through your website.</p>
      ${detailsTable(quote)}
      <p style="margin-top:25px;color:#64748b;">
        Please sign in to your administrator dashboard to review this request.
      </p>
    `,
  ),
})

// Acknowledgement sent to the customer
export const buildCustomerQuoteEmail = (quote) => ({
  subject: 'We Have Received Your Quote Request',
  text: `
Hello ${quote.full_name},

Thank you for contacting GLOBAL BUSINESS OFFICE, LLC.

We have received your quote request for ${quote.service_name}.

Our team will review your request and contact you.

Thank you.
GLOBAL BUSINESS OFFICE, LLC
  `,
  html: emailLayout(
    `Thank You, ${escapeHtml(quote.full_name)}!`,
    `
      <p>Thank you for choosing GLOBAL BUSINESS OFFICE, LLC.</p>
      <p>We have successfully received your quote request.</p>

      <div style="background:#eff6ff;padding:18px;border-radius:8px;margin:20px 0;">
        <p style="margin:0 0 8px;"><strong>Requested Service:</strong></p>
        <p style="margin:0;color:#1d4ed8;">
          ${escapeHtml(quote.service_name)}
        </p>
      </div>

      <p>Our team will review your request and contact you regarding the next steps.</p>
      <p>We appreciate your interest in our services.</p>
    `,
  ),
})

// Email sent when an administrator updates a quote status
export const buildQuoteStatusEmail = (quote) => ({
  subject: `Your Quote Request Status: ${quote.status}`,
  text: `
Hello ${quote.full_name},

The status of your quote request for ${quote.service_name} has been updated.

New Status: ${quote.status}

Thank you,
GLOBAL BUSINESS OFFICE, LLC
  `,
  html: emailLayout(
    'Quote Request Update',
    `
      <p>Hello ${escapeHtml(quote.full_name)},</p>
      <p>The status of your quote request has been updated.</p>

      <div style="background:#eff6ff;padding:18px;border-radius:8px;margin:20px 0;">
        <p><strong>Service:</strong> ${escapeHtml(quote.service_name)}</p>
        <p><strong>New Status:</strong> ${escapeHtml(quote.status)}</p>
      </div>

      <p>Thank you for choosing GLOBAL BUSINESS OFFICE, LLC.</p>
    `,
  ),
})
