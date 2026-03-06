const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const depts = ['Cardiology', 'Neurology', 'Pediatrics', 'Oncology', 'Emergency'];
    for (const name of depts) {
        await prisma.department.upsert({
            where: { name },
            update: {},
            create: { name },
        });
    }
    console.log('Seeded departments');
}

main()
    .catch((e) => console.error(e))
    .finally(async () => await prisma.$disconnect());
