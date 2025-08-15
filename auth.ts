import { users } from "../data/users";

export function getUserFromAuthHeader(authHeader?: string) {
  if (!authHeader) return null;
  const token = authHeader.replace("Bearer ", "").trim();
  return users.find(u => u.id === token) || null;
}

