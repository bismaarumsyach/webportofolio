import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

interface JwtPayload {
  id: number
  email: string
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log('=== AUTH MIDDLEWARE ===')
  console.log('Method:', req.method)
  console.log('URL:', req.url)
  console.log('All Headers:', req.headers)
  console.log('COOKIE:', req.cookies)
  console.log('AUTHORIZATION:', req.headers.authorization)

  // Try cookies first, then Authorization header
  let token = req.cookies.token

  if (!token) {
    const authHeader = req.headers.authorization
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.slice(7)
      console.log('✅ Token from Authorization header')
    }
  } else {
    console.log('✅ Token from cookies')
  }

  if (!token) {
    console.log('❌ No token found')
    return res.status(401).json({ message: 'Unauthorized' })
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as JwtPayload

    console.log('✅ Token verified:', decoded.email)

    // inject user ke request
    ;(req as any).user = decoded

    next()
  } catch (err) {
    console.log('❌ Token verification failed:', err)
    return res.status(401).json({ message: 'Invalid token' })
  }
}
