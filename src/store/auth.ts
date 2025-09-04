import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type User = {
  id: string;
  email: string;
  name?: string;
  role?: "user" | "admin";
};

type AuthState = {
  user?: User;
  token?: string;
};

type AuthActions = {
  login: (email: string, _password: string) => Promise<void>;
  logout: () => void;
};

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      user: undefined,
      token: undefined,
      async login(email) {
        await new Promise((r) => setTimeout(r, 400));
        set({
          user: { id: "u_" + Math.random().toString(36).slice(2), email, name: email.split("@")[0], role: "user" },
          token: "mock-token",
        });
      },
      logout() {
        set({ user: undefined, token: undefined });
      },
    }),
    { name: "auth-store", storage: createJSONStorage(() => localStorage) }
  )
);

export function isAuthenticated() {
  const { user, token } = useAuthStore.getState();
  return Boolean(user && token);
}


