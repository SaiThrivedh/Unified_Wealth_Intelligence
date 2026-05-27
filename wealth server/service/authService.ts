import client from "../utility/pgManager";
import bcrypt from "bcrypt";
import { users } from "../types";

export default async function findUser(
  email: string,
  password: string
): Promise<users | null> {
  const res = await client.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  if (!res.rows.length) return null;

  const user = res.rows[0];

  const isMatch = await bcrypt.compare(password, user.password_hash);

  if (!isMatch) return null;

  return user;
}