// lib/projects.ts
export async function getProjects() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/admin/projects`,
    {
      credentials: 'include',
      cache: 'no-store'
    }
  )

  if (!res.ok) throw new Error('Failed fetch')

  return res.json()
}
