const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

async function main() {
  const prisma = new PrismaClient();

  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "changeme", 12);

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

  const defaultTypes = [
    { name: "文章", slug: "article", mode: "article" },
    { name: "链接", slug: "link", mode: "article" },
    { name: "图片", slug: "image", mode: "image" },
    { name: "视频", slug: "video", mode: "video" },
  ];

  for (const t of defaultTypes) {
    await prisma.contentType.upsert({
      where: { slug: t.slug },
      update: { mode: t.mode },
      create: t,
    });
  }

  console.log("Seed complete.");
  await prisma.$disconnect();
}

main().catch((e) => { console.error(e); process.exit(1); });
