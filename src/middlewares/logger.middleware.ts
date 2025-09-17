import { Request, Response, NextFunction } from "express";

export const loggerMiddleware = (
  req: Request,
  _: Response,
  next: NextFunction
) => {
  console.log(`${req.method} ${req.url} params=${JSON.stringify(req.params)} query=${JSON.stringify(req.query)} body=${JSON.stringify(req.body)}`);
  next();
};
