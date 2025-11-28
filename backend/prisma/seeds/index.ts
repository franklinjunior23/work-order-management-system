import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../src/generated/prisma/client";
import { env } from "../../src/config/env/env";

const connectionString = env.DATABASE_URL;

const adapter = new PrismaPg({
  connectionString,
});
const prisma = new PrismaClient({
  adapter,
});

export async function generateTechnicianSeedData() {
  return await prisma.technician.createMany({
    data: [
      {
        name: "John Doe",
        email: "john.doe@example.com",
        specialty: "Electrical",
        active: true,
      },
      {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        specialty: "Mechanical",
        active: true,
      },
      {
        name: "Mike Johnson",
        email: "mike.johnson@example.com",
        specialty: "Plumbing",
        active: true,
      },
      {
        name: "Emily Davis",
        email: "emily.davis@example.com",
        specialty: "HVAC",
        active: false,
      },
    ],
    skipDuplicates: true,
  });
}

async function main() {
  console.log("[SEED]: Starting seed...");
  await generateTechnicianSeedData();
  console.log("[SEED]: Technician seed completed");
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
