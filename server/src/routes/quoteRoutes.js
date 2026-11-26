
import express from 'express'
import pool from '../config/db.js'

import { sendEmail } from '../services/emailService.js'

import {
  buildBusinessQuoteEmail,
  buildCustomerQuoteEmail,
} from '../services/emailTemplates.js'

const router = express.Router()

const allowedServices = [
  'Residential Cleaning',
  'Commercial Janitorial Cleaning',
  'Carpet Cleaning',
  'Floor Cleaning',
  'Window Cleaning',
  'Pressure Washing',
  'Move-In / Move-Out Cleaning',
  'Post-Construction Cleaning',
  'Other',
]

const allowedPropertyTypes = [
  'Residential',
  'Commercial',
  'Office',
  'Other',
]

router.post('/', async (req, res) => {
  const {
    name,
    email,
    phone,
    service,
    propertyType,
    date,
    message,
  } = req.body

  // Validate required fields
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof phone !== 'string' ||
    !name.trim() ||
    !email.trim() ||
    !phone.trim() ||
    !service ||
    !propertyType ||
    typeof message !== 'string' ||
    !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: 'Please complete all required fields.',
    })
  }

  const cleanName = name.trim()
  const cleanEmail = email.trim().toLowerCase()
  const cleanPhone = phone.trim()
  const cleanMessage = message.trim()

  // Validate field lengths
  if (
    cleanName.length > 150 ||
    cleanEmail.length > 150 ||
    cleanPhone.length > 30 ||
    cleanMessage.length > 5000
  ) {
    return res.status(400).json({
      success: false,
      message: 'One or more fields exceed the allowed length.',
    })
  }

  // Validate email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(cleanEmail)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    })
  }

  // Validate service and property type
  if (!allowedServices.includes(service)) {
    return res.status(400).json({
      success: false,
      message: 'Please select a valid cleaning service.',
    })
  }

  if (!allowedPropertyTypes.includes(propertyType)) {
    return res.status(400).json({
      success: false,
      message: 'Please select a valid property type.',
    })
  }

  // Validate optional date
  let preferredDate = null

  if (date) {
    const validDate =
      typeof date === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(date) &&
      !Number.isNaN(Date.parse(`${date}T00:00:00Z`)) &&
      new Date(`${date}T00:00:00Z`)
        .toISOString()
        .startsWith(date)

    if (!validDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid preferred date.',
      })
    }

    preferredDate = date
  }

  let client

  try {
    // Establish database connection inside try block
    client = await pool.connect()

    await client.query('BEGIN')

    // Create or update the customer
    const customerResult = await client.query(
      `INSERT INTO customers (full_name, email, phone)
       VALUES ($1, $2, $3)
       ON CONFLICT (email)
       DO UPDATE SET
         full_name = EXCLUDED.full_name,
         phone = EXCLUDED.phone
       RETURNING customer_id`,
      [cleanName, cleanEmail, cleanPhone],
    )

    const customerId = customerResult.rows[0].customer_id

    // Find the requested service
    const serviceResult = await client.query(
      `SELECT service_id
       FROM services
       WHERE service_name = $1
       AND is_active = TRUE`,
      [service],
    )

    if (serviceResult.rows.length === 0) {
      await client.query('ROLLBACK')

      return res.status(400).json({
        success: false,
        message: 'The selected service is currently unavailable.',
      })
    }

    const serviceId = serviceResult.rows[0].service_id

    // Save the quote request
    const quoteResult = await client.query(
      `INSERT INTO quote_requests
       (customer_id, service_id, property_type, preferred_date, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING quote_id, created_at`,
      [
        customerId,
        serviceId,
        propertyType,
        preferredDate,
        cleanMessage,
      ],
    )

    // Commit database transaction
    await client.query('COMMIT')

    // Prepare quote information for email notifications
    const quote = {
      full_name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      service_name: service,
      property_type: propertyType,
      preferred_date: preferredDate || 'Not provided',
      message: cleanMessage,
    }

    // Send business and customer emails independently
    const emailResults = await Promise.allSettled([
      sendEmail({
        to: process.env.EMAIL_USER,
        ...buildBusinessQuoteEmail(quote),
      }),

      sendEmail({
        to: cleanEmail,
        ...buildCustomerQuoteEmail(quote),
      }),
    ])

    // Log individual email results
    emailResults.forEach((result, index) => {
      const recipient = index === 0 ? 'Business' : 'Customer'

      if (result.status === 'rejected') {
        console.error(
          `${recipient} quote notification failed:`,
          result.reason?.message || 'Unknown email error',
        )
      } else {
        console.log(
          `${recipient} quote notification sent successfully.`,
        )
      }
    })

    // Return successful quote submission
    return res.status(201).json({
      success: true,
      message: 'Your quote request has been submitted successfully.',
      quote: {
        quoteId: quoteResult.rows[0].quote_id,
        submittedAt: quoteResult.rows[0].created_at,
      },
    })
  } catch (error) {
    if (client) {
      await client.query('ROLLBACK').catch(() => {})
    }

    console.error(
      'Quote submission error:',
      error.stack || error,
    )

    return res.status(500).json({
      success: false,
      message: 'Unable to submit your request at this time. Please try again.',
    })
  } finally {
    client?.release()
  }
})

export default router
