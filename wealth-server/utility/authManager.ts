import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { JwtUser } from "../types";

dotenv.config();

const secret = process.env.SECRET_KEY as string;

function signJWT(payload: JwtUser): string | undefined {
  try {
    const token = jwt.sign(payload, secret, { expiresIn: "1h" });
    return token;
  } catch (error) {
    console.error("Error signing JWT:", error);
    return undefined;
  }
}

function verifyJWT(token: string): JwtUser | undefined {
  try {
    const payload = jwt.verify(token, secret) as JwtUser;
    return payload;
  } catch (error) {
    console.error("JWT verify error:", error);
    return undefined;
  }
}

export { signJWT, verifyJWT };
export default signJWT;