import { Document, model, Schema } from "mongoose";
import { iUser } from "../interfaces/userInterfaces";

interface iUserData extends iUser, Document {}

const userModel = new Schema<iUserData>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isVerifiedToken: {
      type: String,
    },
  },
  { timestamps: true }
);

export default model<iUser>("UserModel", userModel);
