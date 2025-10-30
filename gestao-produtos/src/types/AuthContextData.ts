import type { JSX } from "react";
import type { User } from "./User";

export type AuthContextData = {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  user: User | null;
  token: string | null;
  setToken: (token: string | null) => void;
};

export interface IAuthProvider {
  children: JSX.Element;
}
