import { Application, Request, Response } from "express";
import morgan from "morgan";
import stakeRoutes from "./routes/stakeRoutes";
import monitorRoutes from "./routes/monitorRoutes";
import router from "./routes/router";

export const mainApp = async (app: Application) => {
  try {
    app.use("/api/auth", router);
    app.use("/api/stakes", stakeRoutes);
    app.use("/api/monitor", monitorRoutes);
    app.use(morgan("dev"));
    app.get("/", (req: Request, res: Response) => {
      res.status(200).json({ message: "Welcome to GowagrBE", status: 200 });
    });
  } catch (error) {
    return error;
  }
};
