import type { Prisma } from "@prisma/client";

export const ADMIN_USER_PUBLIC_SELECT = {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  lastLoginAt: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.AdminUserSelect;

export type PublicAdminUser = Prisma.AdminUserGetPayload<{
  select: typeof ADMIN_USER_PUBLIC_SELECT;
}>;
