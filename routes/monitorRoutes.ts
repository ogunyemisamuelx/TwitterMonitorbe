import express from "express";
import { monitorSocialMedia } from "../controllers/monitorController";
import { fetchAndMonitorTweets } from "../controllers/monitoringController";

const monitorRoutes = express.Router();

monitorRoutes.post("/track", monitorSocialMedia);
monitorRoutes.get("/tweets", fetchAndMonitorTweets);

export default monitorRoutes;
