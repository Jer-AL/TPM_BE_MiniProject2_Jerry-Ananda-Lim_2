import { prisma } from "../src/utils/prismaClient.js";
const defaultCategories = ["General", "Reference", "Historical"];

try {
    await Promise.all(
        defaultCategories.map((name) =>
            prisma.category.upsert({
                where: { name },
                update: {},
                create: { name },
            }),
        ),
    );
    console.log("Default categories are ready.");
} finally {
    await prisma.$disconnect();
}
