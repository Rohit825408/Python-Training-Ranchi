import "dotenv/config";
import { AdminRole, PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const email = (
    process.env.ADMIN_EMAIL ?? "admin@pythontrainingranchi.com"
  )
    .trim()
    .toLowerCase();
  const name = process.env.ADMIN_NAME?.trim() || "Admin";
  const password = process.env.ADMIN_PASSWORD ?? "admin123";
  const configuredRounds = Number(process.env.BCRYPT_SALT_ROUNDS ?? "10");
  const saltRounds =
    Number.isInteger(configuredRounds) &&
    configuredRounds >= 4 &&
    configuredRounds <= 15
      ? configuredRounds
      : 10;

  const existing = await prisma.adminUser.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existing) {
    console.log(`Admin user already exists: ${email}`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, saltRounds);
  await prisma.adminUser.create({
    data: {
      name,
      email,
      passwordHash,
      role: AdminRole.SUPER_ADMIN,
      isActive: true,
    },
  });

  console.log(`Seeded SUPER_ADMIN admin user: ${email}`);
}

main()
  .catch((error: unknown) => {
    console.error("Failed to seed admin user:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
