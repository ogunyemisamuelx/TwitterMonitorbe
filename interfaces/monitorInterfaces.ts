export interface IMonitorPost {
  stakeID: string;
  platform: "Twitter" | "Telegram";
  content: string;
  shareBy?: string;
  sharedAt?: Date;
}
