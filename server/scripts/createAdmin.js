
import readline from 'node:readline/promises'
import { stdin, stdout } from 'node:process'

import bcrypt from 'bcrypt'
import pool from '../src/config/db.js'

// Normal text input
const rl = readline.createInterface({
  input: stdin,
  output: stdout,
})

const ask = async (question) => {
  return (await rl.question(question)).trim()
}

// Hidden password input
const askHidden = (question) => {
  return new Promise((resolve, reject) => {
    if (!stdin.isTTY || typeof stdin.setRawMode !== 'function') {
      reject(new Error('Please run this script in a PowerShell terminal.'))
      return
    }

    stdout.write(question)

    let password = ''

    const finish = (error = null) => {
      stdin.removeListener('data', handleInput)
      stdin.setRawMode(false)
      stdin.pause()

      stdout.write('\n')

      if (error) {
        reject(error)
      } else {
        resolve(password)
      }
    }

    const handleInput = (data) => {
      const inputText = data.toString()

      for (const character of inputText) {
        if (character === '\u0003') {
          finish(new Error('Password entry cancelled.'))
          return
        }

        if (character === '\r' || character === '\n') {
          finish()
          return
        }

        if (character === '\u007f' || character === '\b') {
          password = password.slice(0, -1)
          continue
        }

        if (character >= ' ') {
          password += character
        }
      }
    }

    stdin.setRawMode(true)
    stdin.resume()
    stdin.on('data', handleInput)
  })
}

const createAdmin = async () => {
  try {
    console.log('\nGLOBAL BUSINESS OFFICE')
    console.log('Initial Administrator Setup\n')

    const fullName = await ask('Administrator full name: ')
    const email = (
      await ask('Administrator email: ')
    ).toLowerCase()

    // Close readline before switching to raw password input
    rl.close()

    const password = await askHidden(
      'Create administrator password (minimum 12 characters): '
    )

    const confirmPassword = await askHidden(
      'Confirm administrator password: '
    )

    if (!fullName || !email || !password) {
      throw new Error('All fields are required.')
    }

    if (fullName.length > 150 || email.length > 150) {
      throw new Error('Name or email exceeds the allowed length.')
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Please provide a valid email address.')
    }

    if (password.length < 12 || password.length > 128) {
      throw new Error('Password must contain 12–128 characters.')
    }

    if (password !== confirmPassword) {
      throw new Error('The passwords do not match.')
    }

    const existingAdmin = await pool.query(
      `SELECT admin_id
       FROM administrators
       WHERE email = $1`,
      [email],
    )

    if (existingAdmin.rows.length > 0) {
      throw new Error('An administrator with this email already exists.')
    }

    const passwordHash = await bcrypt.hash(password, 12)

    await pool.query(
      `INSERT INTO administrators
       (full_name, email, password_hash, role)
       VALUES ($1, $2, $3, $4)`,
      [fullName, email, passwordHash, 'Administrator'],
    )

    console.log('\nAdministrator account created successfully.')
    console.log(`Email: ${email}`)
    console.log('Password: Securely hashed and stored.')

  } catch (error) {
    console.error('\nAdministrator setup failed:', error.message)
    process.exitCode = 1
  } finally {
    rl.close()
    stdin.pause()
    await pool.end()
  }
}

createAdmin()
