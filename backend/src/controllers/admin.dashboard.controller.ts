import { Request, Response } from 'express'
import prisma from '../prisma'

export const getDashboard = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user // dari authMiddleware

    // Ambil data paralel (efisien)
    const [
      totalProjects,
      totalSkills,
      totalSkillCategories,
      totalTags,
      totalCertificates,
      totalExperiences,
      latestProjects
    ] = await Promise.all([
      prisma.project.count(),
      prisma.skill.count(),
      prisma.skillCategory.count(),
      prisma.projectTag.count(),
      prisma.certificate.count(),
      prisma.experience.count(),
      prisma.project.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          title: true,
          isFeatured: true,
          createdAt: true
        }
      })
    ])

    res.json({
      user,
      stats: {
        totalProjects,
        totalSkills,
        totalSkillCategories,
        totalTags,
        totalCertificates,
        totalExperiences
      },
      latestProjects
    })
  } catch (err) {
    console.error('Dashboard error:', err)
    res.status(500).json({ message: 'Failed to load dashboard' })
  }
}
