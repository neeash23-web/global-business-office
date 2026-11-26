
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

// Gmail SMTP transporter
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
})

// Reusable email sending function
export const sendEmail = async ({
  to,
  subject,
  text,
  html,
}) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
    throw new Error('Email credentials are not configured.')
  }

  const result = await transporter.sendMail({
    from: {
      name: process.env.EMAIL_FROM_NAME || 'GLOBAL BUSINESS OFFICE, LLC',
      address: process.env.EMAIL_USER,
    },
    to,
    subject,
    text,
    html,
  })

  console.log('Email sent successfully:', result.messageId)

  return result
}

// Verify Gmail SMTP connection
export const verifyEmailConnection = async () => {
  try {
    await transporter.verify()

    console.log('Gmail SMTP connection verified successfully.')

    return true
  } catch (error) {
    console.error('Gmail SMTP connection failed:', error.message)

    return false
  }
}
