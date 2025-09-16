import { Request, Response } from "express";
import { Todo } from "../models";

export const createTodoController = async (
  req: Request<{}, {}, { task: string }>,
  res: Response
) => {
  const { task } = req.body;

  const createdTodo = await Todo.create({ task });

  res.json(createdTodo);
};
