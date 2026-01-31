import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getDashboardData = async () => {
  const [
    totalProjects,
    featuredProjects,
    totalSkills,
    totalSkillCategories,
    totalTags,
    totalCertificates,
    totalExperiences,
    latestProjects,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({ where: { isFeatured: true } }),
    prisma.skill.count(),
    prisma.skillCategory.count(),
    prisma.projectTag.count(),
    prisma.certificate.count(),
    prisma.experience.count(),
    prisma.project.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        title: true,
        isFeatured: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    stats: {
      totalProjects,
      featuredProjects,
      totalSkills,
      totalSkillCategories,
      totalTags,
      totalCertificates,
      totalExperiences,
    },
    latestProjects,
  };
};
