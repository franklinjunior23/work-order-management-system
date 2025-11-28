import { Router } from "express";
import { getTechniciansController } from "./techinician.controller";

const routes: Router = Router();

routes.get("/", getTechniciansController);

export default routes;
