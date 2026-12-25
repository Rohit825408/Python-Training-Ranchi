"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    const email = (process.env.ADMIN_EMAIL ?? "admin@pythontrainingranchi.com")
        .trim()
        .toLowerCase();
    const name = process.env.ADMIN_NAME?.trim() || "Admin";
    const password = process.env.ADMIN_PASSWORD ?? "admin123";
    const configuredRounds = Number(process.env.BCRYPT_SALT_ROUNDS ?? "10");
    const saltRounds = Number.isInteger(configuredRounds) &&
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
            role: client_1.AdminRole.SUPER_ADMIN,
            isActive: true,
        },
    });
    console.log(`Seeded SUPER_ADMIN admin user: ${email}`);
}
main()
    .catch((error) => {
    console.error("Failed to seed admin user:", error);
    process.exitCode = 1;
})
    .finally(async () => {
    await prisma.$disconnect();
});
