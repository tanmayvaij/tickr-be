import { Request, Response } from "express";
import { Todo } from "../models";

export const getAllTodosController = async (_: Request, res: Response) => {
  const todos = await Todo.find({});
  res.json(todos);
};
