import { config } from "dotenv";
import express from "express";
import cors from "cors";
import { rootRouter } from "./routers";

config();

const app = express();

app.use(cors);
app.use("/api", rootRouter);

app.listen(process.env.PORT, () => {
  console.log("Server started successfully");
});
