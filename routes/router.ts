import express from "express";
import { Login, Register, Verify } from "../controllers/userController";

const router: any = express.Router();

//Auth
router.route("/register").post(Register);
router.route("/verify/:userID").post(Verify);
router.route("/login").post(Login);

export default router;
