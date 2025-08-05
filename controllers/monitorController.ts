import { Request, Response } from "express";
import { MonitorModel } from "../model/monitorModel";

export const monitorSocialMedia = async (req: Request, res: Response) => {
  try {
    const { stakeID, platform, content, shareBy } = req.body;

    //using of twitter or telegram api here
    const monitored = await MonitorModel.create({
      stakeID,
      platform,
      content,
      shareBy,
    });

    return res.status(201).json({
      message: "Monitored post saved",
      data: monitored,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: "Monitor failed",
      error: error.message,
    });
  }
};
