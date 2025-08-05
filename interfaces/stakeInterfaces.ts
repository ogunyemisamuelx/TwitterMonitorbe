export interface IStake {
  user: string;
  game: string;
  choice: "YES" | "NO";
  amount: number;
  platformSharedTo?: string;
  createdAt?: Date;
}
