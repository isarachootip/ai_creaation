import { prisma } from "../src/lib/prisma";
import bcrypt from "bcryptjs";

async function main() {
  console.log("Seeding fresh AI Creation Post database...");

  const adminEmail =
    process.env.SEED_ADMIN_EMAIL || "admin@ai-creation-post.local";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "ChangeMe123!";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      passwordHash,
      name: "Workspace Admin",
      role: "ADMIN",
    },
  });
  console.log("Admin user ready:", admin.email);

  const existingWorkspace = await prisma.workspace.findFirst({
    where: { ownerId: admin.id },
  });

  if (!existingWorkspace) {
    const workspace = await prisma.workspace.create({
      data: {
        name: "AI Creation Studio",
        ownerId: admin.id,
      },
    });

    await prisma.workspaceMember.create({
      data: {
        userId: admin.id,
        workspaceId: workspace.id,
        role: "ADMIN",
      },
    });
    console.log("Default workspace created:", workspace.name);
  }

  console.log("Database seeded successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
