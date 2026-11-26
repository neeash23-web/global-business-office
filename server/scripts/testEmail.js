
import dotenv from 'dotenv'
import { verifyEmailConnection } from '../src/services/emailService.js'

dotenv.config()

const testConnection = async () => {
  console.log('Testing Gmail SMTP connection...')

  const connected = await verifyEmailConnection()

  if (connected) {
    console.log('SUCCESS: Gmail is ready to send emails.')
  } else {
    console.log('FAILED: Please check your email configuration.')
    process.exitCode = 1
  }
}

testConnection()
