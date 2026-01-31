import { Router } from 'express'
import { authMiddleware } from '../middlewares/auth.middleware'
import { getDashboard } from '../controllers/admin.dashboard.controller'

const router = Router()

// GET /api/admin/dashboard
router.get('/', authMiddleware, getDashboard)

export default router
