import {type Request,type Response,type NextFunction } from "express";
import ApiError from "../utils/apiError.js";

const notFound = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
    ApiError.error(next,`Route not found: ${req.method} ${req.originalUrl}`,404);
};

export default notFound;