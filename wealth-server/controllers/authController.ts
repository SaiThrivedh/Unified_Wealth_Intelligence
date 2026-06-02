import { Request, Response } from "express";
import findUser from "../service/authService";
import signJWT from "../utility/authManager";

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const user = await findUser(email, password);

    if (user) {
      const token = signJWT({
        user_id: user.user_id,
        role: user.role
      });

      if (!token) {
        return res.status(500).json({ message: "Token generation failed" });
      }

      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
         path: "/",
      });

      res.json({ user });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    console.error("Error occurred while logging in:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = (req: Request, res: Response) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
};