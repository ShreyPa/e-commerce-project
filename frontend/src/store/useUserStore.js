import { create } from "zustand";
import { api } from "../lib/api.js";

export const useUserStore = create((set) => ({
  user: null,
  checkingAuth: true,

  // Called once on page load: restores the session from the auth cookie
  checkAuth: async () => {
    try {
      const data = await api("/auth/profile");
      set({ user: data.user, checkingAuth: false });
    } catch {
      set({ user: null, checkingAuth: false });
    }
  },

  signup: async ({ name, email, password }) => {
    const data = await api("/auth/signup", {
      method: "POST",
      body: { name, email, password },
    });
    set({ user: data.user });
    return data.user;
  },

  login: async ({ email, password }) => {
    const data = await api("/auth/login", {
      method: "POST",
      body: { email, password },
    });
    set({ user: data.user });
    return data.user;
  },

  logout: async () => {
    try {
      await api("/auth/logout", { method: "POST" });
    } finally {
      set({ user: null });
    }
  },
}));
