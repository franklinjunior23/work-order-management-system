import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { BAD_REQUEST } from "./http-status";

export const validate = (schema: z.ZodSchema<any>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const { fieldErrors } = result.error.flatten();

      return res.status(BAD_REQUEST).json({ errors: fieldErrors });
    }

    req.body = result.data;
    next();
  };
};
