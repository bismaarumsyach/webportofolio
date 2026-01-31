"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Start seeding...');
    // ======================
    // USER (ADMIN)
    // ======================
    const admin = await prisma.user.upsert({
        where: { email: 'admin@bisma.dev' },
        update: {},
        create: {
            username: 'admin',
            email: 'admin@bisma.dev',
            password: 'hashed-password-placeholder',
        },
    });
    // ======================
    // SKILL CATEGORIES
    // ======================
    const categories = await prisma.skillCategory.createMany({
        data: [
            { name: 'Frontend' },
            { name: 'Backend' },
            { name: 'Database' },
            { name: 'Tools' },
            { name: 'Programming Language' },
        ],
    });
    const frontend = await prisma.skillCategory.findFirst({ where: { name: 'Frontend' } });
    const backend = await prisma.skillCategory.findFirst({ where: { name: 'Backend' } });
    const database = await prisma.skillCategory.findFirst({ where: { name: 'Database' } });
    const tools = await prisma.skillCategory.findFirst({ where: { name: 'Tools' } });
    const language = await prisma.skillCategory.findFirst({ where: { name: 'Programming Language' } });
    // ======================
    // SKILLS
    // ======================
    const skills = await prisma.skill.createMany({
        data: [
            { name: 'React', categoryId: frontend.id },
            { name: 'Next.js', categoryId: frontend.id },
            { name: 'Tailwind CSS', categoryId: frontend.id },
            { name: 'Node.js', categoryId: backend.id },
            { name: 'Express', categoryId: backend.id },
            { name: 'REST API', categoryId: backend.id },
            { name: 'MySQL', categoryId: database.id },
            { name: 'PostgreSQL', categoryId: database.id },
            { name: 'Git', categoryId: tools.id },
            { name: 'Figma', categoryId: tools.id },
            { name: 'Vercel', categoryId: tools.id },
            { name: 'JavaScript', categoryId: language.id },
            { name: 'TypeScript', categoryId: language.id },
        ],
    });
    // ======================
    // PROJECT
    // ======================
    const project = await prisma.project.create({
        data: {
            title: 'Inventory Management System',
            shortDescription: 'Web-based inventory system with FIFO and stock control',
            description: 'This project is designed to manage inventory using FIFO method, stock opname, and real-time reporting.',
            coverImage: '/images/projects/inventory/cover.png',
            isFeatured: true,
        },
    });
    // ======================
    // PROJECT IMAGES (SLIDER)
    // ======================
    await prisma.projectImage.createMany({
        data: [
            {
                projectId: project.id,
                imageUrl: '/images/projects/inventory/feature-1.png',
                caption: 'FIFO stock management implementation',
            },
            {
                projectId: project.id,
                imageUrl: '/images/projects/inventory/feature-2.png',
                caption: 'Stock opname and adjustment',
            },
            {
                projectId: project.id,
                imageUrl: '/images/projects/inventory/feature-3.png',
                caption: 'Inventory reporting dashboard',
            },
        ],
    });
    // ======================
    // TAGS
    // ======================
    const tags = await prisma.projectTag.createMany({
        data: [
            { name: 'Inventory' },
            { name: 'FIFO' },
            { name: 'REST API' },
            { name: 'Dashboard' },
        ],
    });
    const inventoryTag = await prisma.projectTag.findFirst({ where: { name: 'Inventory' } });
    const fifoTag = await prisma.projectTag.findFirst({ where: { name: 'FIFO' } });
    const apiTag = await prisma.projectTag.findFirst({ where: { name: 'REST API' } });
    await prisma.projectTagMap.createMany({
        data: [
            { projectId: project.id, tagId: inventoryTag.id },
            { projectId: project.id, tagId: fifoTag.id },
            { projectId: project.id, tagId: apiTag.id },
        ],
    });
    // ======================
    // PROJECT SKILLS
    // ======================
    const react = await prisma.skill.findFirst({ where: { name: 'React' } });
    const node = await prisma.skill.findFirst({ where: { name: 'Node.js' } });
    const mysql = await prisma.skill.findFirst({ where: { name: 'MySQL' } });
    await prisma.projectSkill.createMany({
        data: [
            { projectId: project.id, skillId: react.id },
            { projectId: project.id, skillId: node.id },
            { projectId: project.id, skillId: mysql.id },
        ],
    });
    // ======================
    // CERTIFICATE
    // ======================
    await prisma.certificate.create({
        data: {
            title: 'Fullstack Web Developer',
            issuer: 'Dicoding Indonesia',
            issuedAt: new Date('2024-01-01'),
            imageUrl: '/images/certificates/fullstack.png',
        },
    });
    // ======================
    // EXPERIENCE
    // ======================
    await prisma.experience.create({
        data: {
            role: 'Software Engineer Intern',
            company: 'PT Contoh Teknologi',
            description: 'Developed internal systems and collaborated with cross-functional teams.',
            startDate: new Date('2023-06-01'),
            endDate: new Date('2023-12-01'),
        },
    });
    console.log('✅ Seeding finished successfully.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
