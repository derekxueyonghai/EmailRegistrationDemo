import express, { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { Pool } from 'pg'
import validator from 'validator'

dotenv.config()

const app: Express = express()
const port = process.env.PORT || 5000

// Database connection pool
const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

// Test database connection
pool.connect((err, client, release) => {
  if (err) {
    console.error('Error connecting to the database:', err.stack)
  } else {
    console.log('✓ Database connected successfully')
    release()
  }
})

// Initialize database table
const initDB = async () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `
  try {
    await pool.query(createTableQuery)
    console.log('✓ Database table initialized')
  } catch (error) {
    console.error('Error initializing database:', error)
  }
}

initDB()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Request logging middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`)
  next()
})

// Routes
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Server is running' })
})

app.post('/api/register', async (req: Request, res: Response) => {
  const { email } = req.body

  // Validation
  if (!email) {
    return res.status(400).json({ error: 'Email is required' })
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format' })
  }

  const normalizedEmail = validator.normalizeEmail(email) || email.toLowerCase()

  try {
    // Check if email already exists
    const checkQuery = 'SELECT * FROM users WHERE email = $1'
    const checkResult = await pool.query(checkQuery, [normalizedEmail])

    if (checkResult.rows.length > 0) {
      return res.status(409).json({ error: 'Email already registered' })
    }

    // Insert new user
    const insertQuery = 'INSERT INTO users (email) VALUES ($1) RETURNING *'
    const insertResult = await pool.query(insertQuery, [normalizedEmail])

    console.log(`✓ New user registered: ${normalizedEmail}`)

    res.status(201).json({
      message: 'Registration successful! Welcome aboard.',
      user: {
        id: insertResult.rows[0].id,
        email: insertResult.rows[0].email,
        created_at: insertResult.rows[0].created_at,
      },
    })
  } catch (error) {
    console.error('Database error:', error)
    res.status(500).json({ error: 'Internal server error. Please try again later.' })
  }
})

// Get all registered users (for testing/admin purposes)
app.get('/api/users', async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT id, email, created_at FROM users ORDER BY created_at DESC')
    res.json({
      count: result.rows.length,
      users: result.rows,
    })
  } catch (error) {
    console.error('Database error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Server error:', err)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server
app.listen(port, () => {
  console.log(`\n🚀 Server is running on http://localhost:${port}`)
  console.log(`📝 API endpoints:`)
  console.log(`   - POST http://localhost:${port}/api/register`)
  console.log(`   - GET  http://localhost:${port}/api/users`)
  console.log(`   - GET  http://localhost:${port}/api/health\n`)
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server')
  pool.end(() => {
    console.log('Database pool closed')
  })
})
