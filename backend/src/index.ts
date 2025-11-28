import express from "express";
import morgan from "morgan";
import { env } from "./config/env/env";
import { errorHandler, notFound } from "./middlewares";
import corsOptions from "./config/cors";

import ordenRoutes from "./modules/order/order.routes";
import technicianRoutes from "./modules/technician/techinician.routes";

export function boostrap() {
  const app = express();

  //
  app.use(express.json());
  app.use(morgan("dev"));
  app.use(corsOptions);

  // Test route
  app.get("/", (req, res) => {
    res.send("API running 🚀");
  });

  app.use("/api/order", ordenRoutes);
  app.use("/api/technician", technicianRoutes);

  app.use(notFound);
  app.use(errorHandler);

  app.listen(env.PORT, () => {
    console.log(`[APP]: Server running on http://localhost:${env.PORT}`);
  });
}
boostrap();
