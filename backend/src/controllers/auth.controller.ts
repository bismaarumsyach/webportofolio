import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import prisma from '../prisma'

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email & password required' })
  }

  const user = await prisma.user.findUnique({
    where: { email }
  })

  if (!user || !user.password) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const isValid = await bcrypt.compare(password, user.password)

  if (!isValid) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET!,
    { expiresIn: '1d' }
  )

  res.cookie('token', token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',  // Only in production
  sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
  maxAge: 24 * 60 * 60 * 1000,  // 1 hari
})

res.json({
  message: 'Login success',
  user: {
    id: user.id,
    email: user.email,
    username: user.username
  }
})

}

export const register = async (req: Request, res: Response) => {
  const { username, email, password } = req.body

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields required' })
  }

  const existingUser = await prisma.user.findUnique({
    where: { email: email.toLowerCase() }
  })

  if (existingUser) {
    return res.status(409).json({ message: 'Email already registered' })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: {
      username,
      email: email.toLowerCase(),
      password: hashedPassword
    }
  })

  res.status(201).json({
    id: user.id,
    email: user.email,
    username: user.username
  })
}

export const me = async (req: Request, res: Response) => {
  const user = (req as any).user

  const data = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      id: true,
      email: true,
      username: true
    }
  })

  res.json(data)
}

