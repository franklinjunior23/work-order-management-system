import type { Technician } from "../../generated/prisma/client";
import { prisma } from "../../utils/prisma";

const getTechnicians = async ():Promise<Technician[]> => {
    return prisma.technician.findMany();
}

const getTechnicianById = async (id: number):Promise<Technician | null> => {
    return prisma.technician.findUnique({
        where: { id },
    });
}

export default {
    getTechnicians,
    getTechnicianById,
}