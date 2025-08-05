import express from "express";
import { createStake } from "../controllers/stakeController";

const stakeRoutes: any = express.Router();

//StakeAuth
stakeRoutes.post("/create-stake", createStake);

export default stakeRoutes;
