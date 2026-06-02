import { Request, Response, NextFunction } from "express";
import { verifyJWT } from "../utility/authManager";
import { JwtUser } from "../types";

const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const token =
  req.cookies.token ||
  req.headers.authorization?.split(" ")[1];
  if (!token) {
    res.status(401).json({ message: "No token" });
    return;
  }

  const payload = verifyJWT(token);

  if (!payload) {
    res.status(401).json({ message: "Invalid/expired token" });
    return;
  }

  req.user = payload as JwtUser;
  next();
};

export default authenticate;