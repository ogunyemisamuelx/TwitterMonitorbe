import mongoose from "mongoose";
import { IStake } from "../interfaces/stakeInterfaces";

const stakeSchema = new mongoose.Schema<IStake>(
  {
    user: { type: String, required: true },
    game: { type: String, required: true },
    choice: { type: String, enum: ["YES", "NO"], required: true },
    amount: { type: Number, required: true },
    platformSharedTo: { type: String },
  },
  { timestamps: true }
);

export const stakeModel = mongoose.model<IStake>("Stake", stakeSchema);
