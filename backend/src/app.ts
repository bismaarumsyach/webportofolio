import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { authMiddleware } from './middlewares/auth.middleware'

import authRoutes from './routes/auth.route'
import adminDashboardRoute from "./routes/admin.dashboard.route"


const app = express()

// Set NODE_ENV for development
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = 'development'
}

// CORS MUST come before cookie-parser
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5000'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'], // Add Cookie here
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
}))

app.use(cookieParser())
app.use(express.json())

// Log all requests AFTER middleware setup
app.use((req, res, next) => {
  console.log(`\n📨 ${req.method} ${req.path}`) // Use req.path instead of req.url
  console.log('From:', req.headers.origin)
  console.log('Cookies:', req.cookies)
  next()
})

app.get('/', (req, res) => {
  res.send('Backend API running 🚀')
})

app.use('/auth', authRoutes)
app.use("/api/admin/dashboard", adminDashboardRoute) // This should work


// 404 handler - ADD THIS
app.use((req, res) => {
  console.log('❌ 404 - Route not found:', req.path)
  res.status(404).json({ error: 'Route not found', path: req.path })
})

// Error handler - ADD THIS
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('💥 Error:', err)
  res.status(500).json({ error: 'Internal server error', message: err.message })
})

export default app