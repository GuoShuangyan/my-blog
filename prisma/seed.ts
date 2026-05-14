import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash(process.env.ADMIN_PASSWORD || "changeme", 12);

  await prisma.adminUser.upsert({
    where: { username: process.env.ADMIN_USERNAME || "admin" },
    update: { passwordHash },
    create: {
      username: process.env.ADMIN_USERNAME || "admin",
      passwordHash,
    },
  });

  await prisma.setting.upsert({
    where: { key: "site_name" },
    update: {},
    create: { key: "site_name", value: JSON.stringify("My Blog") },
  });

  await prisma.setting.upsert({
    where: { key: "site_description" },
    update: {},
    create: { key: "site_description", value: JSON.stringify("A personal blog") },
  });

  await prisma.setting.upsert({
    where: { key: "about_content" },
    update: {},
    create: { key: "about_content", value: JSON.stringify("# About\n\nWelcome to my blog.") },
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
