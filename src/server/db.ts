import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as typeof globalThis & {
  humanimsPrisma?: PrismaClient;
};

let prisma: PrismaClient | undefined = globalForPrisma.humanimsPrisma;

export function getDb() {
  if (!prisma) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL is not set");

    prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
    if (process.env.NODE_ENV !== "production") globalForPrisma.humanimsPrisma = prisma;
  }

  return prisma;
}
