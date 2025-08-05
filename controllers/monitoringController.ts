import { Request, Response } from "express";
import { MonitorModel } from "../model/monitorModel";
import axios from "axios";
import axiosRetry from "axios-retry";
import env from "dotenv";
env.config();

axiosRetry(axios, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => error.response?.status === 429,
});

export const fetchAndMonitorTweets = async (req: Request, res: Response) => {
  try {
    const rawQuery = (req.query.query as string) || "gowagr";
    const query = encodeURIComponent(rawQuery); // Ensure safe URL
    const bearerToken = process.env.TWITTER_BEARER_TOKEN;

    if (!bearerToken) {
      return res.status(500).json({ message: "Twitter token missing" });
    }

    const twitterURL = `https://api.twitter.com/2/tweets/search/recent?query=${query}&max_results=5&tweet.fields=author_id`;

    const twitterRes: any = await axios.get(twitterURL, {
      headers: {
        Authorization: `Bearer ${bearerToken}`,
      },
    });

    const tweets = twitterRes.data.data || [];

    const monitoredTweets = await Promise.all(
      tweets.map(async (tweet: any) => {
        return await MonitorModel.create({
          stakeID: "external",
          platform: "Twitter",
          content: tweet.text,
          shareBy: tweet.author_id || "unknown",
        });
      })
    );

    return res.status(200).json({
      message: `Fetched and saved ${monitoredTweets.length} tweets for '${rawQuery}'`,
      data: monitoredTweets,
    });
  } catch (error: any) {
    console.error("Fetch monitor Error:", error.message);
    return res.status(500).json({
      message: "Failed to fetch tweets",
      error: error.message,
    });
  }
};
