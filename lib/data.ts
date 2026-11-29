
import "server-only";

import { getDatabase } from "@/lib/projects-db";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

export async function getUserByEmail(
  email: string
): Promise<AuthUser | null> {
  const sql = getDatabase();

  const rows = await sql`
    SELECT id, name, email, password_hash
    FROM users
    WHERE LOWER(email) = LOWER(${email})
    LIMIT 1
  `;

  if (rows.length === 0) {
    return null;
  }

  const user = rows[0];

  return {
    id: String(user.id),
    name: String(user.name),
    email: String(user.email),
    passwordHash: String(user.password_hash),
  };
}
