import { Router } from "express";
import { todosRouter } from "./todos.routes";

export const rootRouter = Router();

rootRouter.use("/todos", todosRouter);
