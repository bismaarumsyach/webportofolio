import { cookies } from 'next/headers'

const API_URL = 'http://localhost:5000'

export async function getMe() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value

    console.log('Token from cookies:', token ? '✅ Found' : '❌ Not found')

    if (!token) {
      console.log('No token available')
      return null
    }

    console.log('Sending Authorization header:', `Bearer ${token.substring(0, 20)}...`)

    const res = await fetch(`${API_URL}/auth/me`, {
      cache: 'no-store',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })

    console.log('Backend response status:', res.status)

    if (!res.ok) {
      console.log('getMe failed:', res.status, res.statusText)
      const error = await res.text()
      console.log('Error detail:', error)
      return null
    }

    const data = await res.json()
    console.log('✅ User authenticated:', data.email)
    return data
  } catch (error) {
    console.error('Auth error:', error)
    return null
  }
}

