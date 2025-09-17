import { config } from "dotenv";
import express from "express";
import cors from "cors";
import { rootRouter } from "./routers";
import { connectToDatabase } from "./db";
import { loggerMiddleware } from "./middlewares";

config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.use("/api", rootRouter);

app.listen(process.env.PORT, async () => {
  await connectToDatabase();
  console.log("Server started successfully");
});
