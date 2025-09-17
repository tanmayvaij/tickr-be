import { Request, Response } from "express";
import { Todo } from "../models";

export const deleteTodoController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  const { id } = req.params;

  const deletedTodo = await Todo.findByIdAndDelete(id);

  res.json(deletedTodo);
};
