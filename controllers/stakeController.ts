import { Request, Response } from "express";
import { stakeModel } from "../model/stakeModel";

export const createStake = async (req: Request, res: Response) => {
  try {
    const { user, game, choice, amount, platformSharedTo } = req.body;

    const newStake = await stakeModel.create({
      user,
      game,
      choice,
      amount,
      platformSharedTo,
    });

    return res.status(201).json({
      message: "Stake created successfully",
      data: newStake,
    });
  } catch (error: any) {
    return res.status(404).json({
      message: error.message || "internal server error",
    });
  }
};
