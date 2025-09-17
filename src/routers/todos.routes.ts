import { Router } from "express";
import {
  createTodoController,
  deleteTodoController,
  getAllTodosController,
  updateTodoController,
} from "../controllers";

export const todosRouter = Router();

todosRouter.route("/")
    .get(getAllTodosController)
    .post(createTodoController);

todosRouter
  .route("/:id")
  .put(updateTodoController)
  .delete(deleteTodoController);
