
import pool from '../config/db.js'

import { sendEmail } from '../services/emailService.js'

import {
  buildQuoteStatusEmail,
} from '../services/emailTemplates.js'

// Allowed quote statuses
const ALLOWED_STATUSES = [
  'Pending',
  'In Progress',
  'Completed',
]

// Dashboard statistics
export const getDashboardStats = async (req, res) => {
  try {
    const statisticsResult = await pool.query(`
      SELECT
        (SELECT COUNT(*) FROM customers)::INTEGER
          AS total_customers,

        (SELECT COUNT(*) FROM quote_requests)::INTEGER
          AS total_quotes,

        (SELECT COUNT(*)
         FROM quote_requests
         WHERE status = 'Pending')::INTEGER
          AS pending_quotes,

        (SELECT COUNT(*)
         FROM quote_requests
         WHERE status = 'In Progress')::INTEGER
          AS in_progress_quotes,

        (SELECT COUNT(*)
         FROM quote_requests
         WHERE status = 'Completed')::INTEGER
          AS completed_quotes
    `)

    const recentQuotesResult = await pool.query(`
      SELECT
        q.quote_id,
        c.full_name,
        c.email,
        c.phone,
        s.service_name,
        q.property_type,
        q.preferred_date,
        q.status,
        q.created_at
      FROM quote_requests q
      INNER JOIN customers c
        ON q.customer_id = c.customer_id
      INNER JOIN services s
        ON q.service_id = s.service_id
      ORDER BY q.created_at DESC
      LIMIT 5
    `)

    return res.status(200).json({
      success: true,
      statistics: statisticsResult.rows[0],
      recentQuotes: recentQuotesResult.rows,
    })
  } catch (error) {
    console.error('Dashboard statistics error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve dashboard statistics.',
    })
  }
}

// Retrieve all quote requests
export const getAllQuotes = async (req, res) => {
  try {
    const { search = '', status = '' } = req.query

    const searchTerm = String(search).trim()
    const selectedStatus = String(status).trim()

    if (
      selectedStatus &&
      !ALLOWED_STATUSES.includes(selectedStatus)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid quote status filter.',
      })
    }

    const values = []
    const conditions = []

    if (searchTerm) {
      values.push(`%${searchTerm}%`)
      const searchIndex = values.length

      conditions.push(`
        (
          c.full_name ILIKE $${searchIndex}
          OR c.email ILIKE $${searchIndex}
          OR c.phone ILIKE $${searchIndex}
          OR s.service_name ILIKE $${searchIndex}
          OR CAST(q.quote_id AS TEXT) ILIKE $${searchIndex}
        )
      `)
    }

    if (selectedStatus) {
      values.push(selectedStatus)
      conditions.push(`q.status = $${values.length}`)
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(' AND ')}`
      : ''

    const result = await pool.query(
      `
        SELECT
          q.quote_id,
          c.full_name,
          c.email,
          c.phone,
          s.service_name,
          q.property_type,
          q.preferred_date,
          q.message,
          q.status,
          q.created_at
        FROM quote_requests q
        INNER JOIN customers c
          ON q.customer_id = c.customer_id
        INNER JOIN services s
          ON q.service_id = s.service_id
        ${whereClause}
        ORDER BY q.created_at DESC
      `,
      values,
    )

    return res.status(200).json({
      success: true,
      total: result.rows.length,
      quotes: result.rows,
    })
  } catch (error) {
    console.error('Retrieve quotes error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve quote requests.',
    })
  }
}

// Update quote request status and record audit history
export const updateQuoteStatus = async (req, res) => {
  const client = await pool.connect()

  try {
    const quoteId = Number(req.params.id)
    const { status } = req.body

    if (
      !Number.isSafeInteger(quoteId) ||
      quoteId <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid quote request ID.',
      })
    }

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid quote status.',
      })
    }

    if (!req.admin?.admin_id) {
      return res.status(401).json({
        success: false,
        message: 'Administrator authentication required.',
      })
    }

    await client.query('BEGIN')

    const existingQuoteResult = await client.query(
      `
        SELECT
          q.quote_id,
          q.status,
          c.full_name,
          c.email,
          s.service_name
        FROM quote_requests q
        INNER JOIN customers c
          ON q.customer_id = c.customer_id
        INNER JOIN services s
          ON q.service_id = s.service_id
        WHERE q.quote_id = $1
        FOR UPDATE OF q
      `,
      [quoteId],
    )

    if (existingQuoteResult.rows.length === 0) {
      await client.query('ROLLBACK')

      return res.status(404).json({
        success: false,
        message: 'Quote request not found.',
      })
    }

    const existingQuote = existingQuoteResult.rows[0]

    if (existingQuote.status === status) {
      await client.query('COMMIT')

      return res.status(200).json({
        success: true,
        message: 'Quote status is already set to this value.',
        quote: {
          quote_id: quoteId,
          status,
        },
        notificationStatus: 'Not Required',
      })
    }

    const updateResult = await client.query(
      `
        UPDATE quote_requests
        SET status = $1
        WHERE quote_id = $2
        RETURNING quote_id, status
      `,
      [status, quoteId],
    )

    const historyResult = await client.query(
      `
        INSERT INTO quote_status_history (
          quote_id,
          previous_status,
          new_status,
          changed_by,
          customer_email,
          notification_status
        )
        VALUES ($1, $2, $3, $4, $5, 'Pending')
        RETURNING history_id
      `,
      [
        quoteId,
        existingQuote.status,
        status,
        req.admin.admin_id,
        existingQuote.email,
      ],
    )

    const historyId = historyResult.rows[0].history_id

    await client.query('COMMIT')

    let notificationStatus = 'Sent'

    try {
      await sendEmail({
        to: existingQuote.email,
        ...buildQuoteStatusEmail({
          full_name: existingQuote.full_name,
          service_name: existingQuote.service_name,
          status,
        }),
      })

      await pool.query(
        `
          UPDATE quote_status_history
          SET
            notification_status = 'Sent',
            notification_sent_at = CURRENT_TIMESTAMP,
            notification_error = NULL
          WHERE history_id = $1
        `,
        [historyId],
      )

      console.log(
        `Quote status notification sent to ${existingQuote.email}.`,
      )
    } catch (emailError) {
      notificationStatus = 'Failed'

      console.error(
        'Quote status notification failed:',
        emailError.message,
      )

      try {
        await pool.query(
          `
            UPDATE quote_status_history
            SET
              notification_status = 'Failed',
              notification_error = $1
            WHERE history_id = $2
          `,
          [
            String(
              emailError.message || 'Unknown email error',
            ).slice(0, 2000),
            historyId,
          ],
        )
      } catch (historyError) {
        console.error(
          'Unable to record email notification failure:',
          historyError.message,
        )
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Quote request status updated successfully.',
      quote: updateResult.rows[0],
      historyId,
      notificationStatus,
    })
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {})

    console.error('Update quote status error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to update quote request status.',
    })
  } finally {
    client.release()
  }
}

// Retrieve all customers
export const getAllCustomers = async (req, res) => {
  try {
    const { search = '' } = req.query
    const searchTerm = String(search).trim()

    const values = []
    let whereClause = ''

    if (searchTerm) {
      values.push(`%${searchTerm}%`)

      whereClause = `
        WHERE
          c.full_name ILIKE $1
          OR c.email ILIKE $1
          OR c.phone ILIKE $1
      `
    }

    const result = await pool.query(
      `
        SELECT
          c.customer_id,
          c.full_name,
          c.email,
          c.phone,
          c.address,
          c.created_at,
          COUNT(q.quote_id)::INTEGER AS total_requests
        FROM customers c
        LEFT JOIN quote_requests q
          ON c.customer_id = q.customer_id
        ${whereClause}
        GROUP BY
          c.customer_id,
          c.full_name,
          c.email,
          c.phone,
          c.address,
          c.created_at
        ORDER BY c.created_at DESC
      `,
      values,
    )

    return res.status(200).json({
      success: true,
      total: result.rows.length,
      customers: result.rows,
    })
  } catch (error) {
    console.error('Retrieve customers error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve customer records.',
    })
  }
}

// Retrieve quote audit history and database-wide statistics
export const getQuoteAuditHistory = async (req, res) => {
  try {
    const {
      search = '',
      notificationStatus = '',
    } = req.query

    const searchTerm = String(search).trim()
    const selectedNotificationStatus =
      String(notificationStatus).trim()

    const allowedNotificationStatuses = [
      'Pending',
      'Sent',
      'Failed',
    ]

    if (
      selectedNotificationStatus &&
      !allowedNotificationStatuses.includes(
        selectedNotificationStatus,
      )
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid notification status filter.',
      })
    }

    // Retrieve overall statistics without applying table filters
    const statisticsResult = await pool.query(`
      SELECT
        COUNT(*)::INTEGER AS total_activities,

        COUNT(*) FILTER (
          WHERE notification_status = 'Sent'
        )::INTEGER AS emails_sent,

        COUNT(*) FILTER (
          WHERE notification_status = 'Failed'
        )::INTEGER AS failed_notifications

      FROM quote_status_history
    `)

    const values = []
    const conditions = []

    if (searchTerm) {
      values.push(`%${searchTerm}%`)
      const index = values.length

      conditions.push(`
        (
          CAST(h.quote_id AS TEXT) ILIKE $${index}
          OR h.customer_email ILIKE $${index}
          OR a.full_name ILIKE $${index}
          OR h.previous_status ILIKE $${index}
          OR h.new_status ILIKE $${index}
        )
      `)
    }

    if (selectedNotificationStatus) {
      values.push(selectedNotificationStatus)

      conditions.push(
        `h.notification_status = $${values.length}`,
      )
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(' AND ')}`
      : ''

    const result = await pool.query(
      `
        SELECT
          h.history_id,
          h.quote_id,
          h.previous_status,
          h.new_status,
          h.changed_at,
          h.customer_email,
          h.notification_status,
          h.notification_sent_at,
          h.notification_error,
          a.admin_id,
          a.full_name AS administrator_name
        FROM quote_status_history h
        INNER JOIN administrators a
          ON h.changed_by = a.admin_id
        ${whereClause}
        ORDER BY h.changed_at DESC
      `,
      values,
    )

    return res.status(200).json({
      success: true,
      statistics: statisticsResult.rows[0],
      total: result.rows.length,
      history: result.rows,
    })
  } catch (error) {
    console.error(
      'Retrieve quote audit history error:',
      error.message,
    )

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve quote audit history.',
    })
  }
}
