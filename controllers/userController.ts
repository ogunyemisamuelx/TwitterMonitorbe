import env from "dotenv";
env.config();
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { Request, Response } from "express";
import userModel from "../model/userModel";
import crypto from "crypto";

export const Register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(404)
        .json({ message: "All field Required", status: 404 });
    }
    const hashed = await bcryptjs.hash(password, 10);

    const token = crypto.randomBytes(4).toString("hex");

    const user = await userModel.create({
      name,
      email,
      password: hashed,
      isVerifiedToken: token,
    });
    // console.log("user:", user);

    return res.status(201).json({
      message: "Account created successfully",
      data: user,
      status: 201,
    });
  } catch (error: any) {
    return res
      .status(404)
      .json({ message: error.message || "internal server error" });
  }
};

export const Verify = async (req: Request, res: Response) => {
  try {
    const { userID } = req.params;

    const user = await userModel.findById(userID);

    if (user) {
      await userModel.findByIdAndUpdate(
        user?._id,
        {
          isVerifiedToken: "",
          isVerified: true,
        },
        { new: true }
      );

      return res.status(201).json({
        message: "Account verified successfully",
        status: 201,
      });
    } else {
      return res.status(404).json({ message: "Error verifying" });
    }
  } catch (error: any) {
    return res
      .status(404)
      .json({ message: error.message || "internal server error" });
  }
};

export const Login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "user does not exist" });
    }
    const descryptPassword = await bcryptjs.compare(password, user?.password);
    if (!descryptPassword) {
      return res.status(404).json({ message: "Incorrect Password" });
    }

    if (user?.isVerified && user?.isVerifiedToken === "") {
      const token = jwt.sign(
        { id: user?._id },
        process.env.JWT_SECRET as string,
        { expiresIn: parseInt(process.env.JWT_EXPIRES as string, 10) }
      );
      return res.status(201).json({
        message: "Welcome Back",
        data: token,
        status: 201,
      });
    } else {
      return res.status(404).json({ message: "Go verify account" });
    }
  } catch (error: any) {
    return res
      .status(404)
      .json({ message: error.message || "internal server error" });
  }
};

export const FindOne = async (req: Request, res: Response) => {
  try {
    const { userID } = req.params;

    const user = await userModel.findById(userID);

    return res
      .status(200)
      .json({ message: "One user found successfully", data: user });
  } catch (error) {
    return res.status(404).json({ message: "Error finding one user" });
  }
};

export const FindAll = async (req: Request, res: Response) => {
  try {
    const user = await userModel.find();

    return res
      .status(200)
      .json({ message: "All user found sucessfully", data: user });
  } catch (error) {
    return res.status(404).json({ message: "Error findall user" });
  }
};

export const ForgetPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    const user = await userModel.findOne({ email });

    const token = crypto.randomBytes(6).toString("hex");
    if (user) {
      await userModel.findByIdAndUpdate(
        user?._id,
        {
          isVerifiedToken: token,
        },
        { new: true }
      );
      return res.status(200).json({
        message: "An email has been sent to go and verify",
        status: 200,
      });
    } else {
      return res.status(404).json({ message: "Error with forgetpassword" });
    }
  } catch (error: any) {
    return res.status(404).json({ message: error.message || "Error" });
  }
};

export const ResetPassword = async (req: Request, res: Response) => {
  try {
    const { userID } = req.params;
    const { password } = req.body;

    const hashed = await bcryptjs.hash(password, 10);
    const user = await userModel.findById(userID);

    if (user) {
      await userModel.findByIdAndUpdate(user?._id, {
        isVerifiedToken: "",
        password: hashed,
      });

      return res.status(200).json({ message: "Password reset succesfully" });
    } else {
      return res.status(404).json({ message: "error reseting password" });
    }
  } catch (error: any) {
    return res.status(404).json({ message: error.message || "Error" });
  }
};
