import { Request, Response } from "express";
import { Todo } from "../models";

export const updateTodoController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  const { id } = req.params;

  const updatedTodo = await Todo.findByIdAndUpdate(id, req.body, { new: true });

  res.json(updatedTodo);
};
