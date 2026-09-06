import type { MenuModule } from "./menu.types";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role?: string;
  permissions: string[];
}

export interface AuthBootstrapResponse {
  user: UserProfile;
  modules: MenuModule[];
}

export interface TokenResponse {
  accessToken: string;
  refreshToken?: string;
}

export interface LoginResponse extends TokenResponse {
  role: string;
  user: UserProfile;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export type AuthStatus =
  | "idle"
  | "loading"
  | "authenticated"
  | "unauthenticated";
