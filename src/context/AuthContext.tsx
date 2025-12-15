import { createContext, useContext } from "react";
import type { AuthTokenResponsePassword, User } from "@supabase/supabase-js";

export const AuthContext = createContext<{
  user: User | null;
  loading?: boolean;
  signInWithPassword?: (
    email: string,
    password: string
  ) => Promise<AuthTokenResponsePassword>;
  signOut?: () => Promise<{ error: Error | null }>;
}>({
  user: null,
});

export const useAuth = () => {
  return useContext(AuthContext);
};
