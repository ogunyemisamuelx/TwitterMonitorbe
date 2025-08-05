import mongoose from "mongoose";
import { IMonitorPost } from "../interfaces/monitorInterfaces";

const monitorSchema = new mongoose.Schema<IMonitorPost>(
  {
    stakeID: { type: String, required: true },
    platform: { type: String, enum: ["Twitter", "Telegram"], required: true },
    content: { type: String, required: true },
    shareBy: { type: String },
    sharedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const MonitorModel = mongoose.model<IMonitorPost>(
  "MonitorPost",
  monitorSchema
);
