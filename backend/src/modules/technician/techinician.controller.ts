import techinicianRepository from "./techinician.repository";
import { OK } from "../../utils/http-status";
import type { Request, Response } from "express";

export const getTechniciansController = async (req: Request, res: Response) => {
  const technicians = await techinicianRepository.getTechnicians();
  res.status(OK).json(technicians);
};
