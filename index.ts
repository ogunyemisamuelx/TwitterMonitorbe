import express, { Application } from "express";
import cors from "cors";
import env from "dotenv";
import { dbConfig } from "./utils/dbConfig";
import { mainApp } from "./mainApp";
env.config();

const app: Application = express();

app.use(express.json());
app.use(cors());
const port = process.env.PORT || 3000;
mainApp(app);

app.listen(port, () => {
  console.clear();
  console.log(`Server is running on port ${port}`);
  dbConfig();
});
