export type UserRole = "ADMIN" | "RELATIONSHIP_MANAGER" | "INVESTOR";

export interface PublicUser {
  user_id: string;
  full_name: string;
  email: string;
  role: UserRole;
}

export interface LoginResponse {
  user: PublicUser;
}
