import { create } from "zustand";
import { persist } from "zustand/middleware";
import { users, type Role, type User } from "./mock-data";

interface Notification {
  id: string;
  type: "assignment" | "quiz" | "graded" | "announcement" | "system";
  message: string;
  time: string;
  read: boolean;
}

interface AuthState {
  user: User | null;
  notifications: Notification[];
  login: (email: string, role: Role) => User | null;
  register: (name: string, email: string, role: Role) => User;
  logout: () => void;
  markAllRead: () => void;
}

const seedNotifications = (role: Role): Notification[] => {
  const base: Notification[] = [
    { id: "n1", type: "announcement", message: "New announcement in Intro to Algorithms", time: "2h ago", read: false },
    { id: "n2", type: "assignment", message: "Assignment due in 3 days", time: "5h ago", read: false },
    { id: "n3", type: "graded", message: "Design system audit graded: 72/80", time: "1d ago", read: true },
  ];
  if (role === "teacher") {
    return [
      { id: "n1", type: "assignment", message: "3 new submissions for Sorting benchmark", time: "1h ago", read: false },
      { id: "n2", type: "quiz", message: "Quiz attempts ready for review", time: "4h ago", read: false },
      { id: "n3", type: "system", message: "Course backup completed", time: "1d ago", read: true },
    ];
  }
  if (role === "admin") {
    return [
      { id: "n1", type: "system", message: "12 new user registrations today", time: "30m ago", read: false },
      { id: "n2", type: "system", message: "Storage at 64% capacity", time: "3h ago", read: false },
    ];
  }
  return base;
};

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      notifications: [],
      login: (email, role) => {
        const found = users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role,
        );
        const user =
          found ??
          users.find((u) => u.role === role) ??
          null;
        if (user) set({ user, notifications: seedNotifications(user.role) });
        return user;
      },
      register: (name, email, role) => {
        const user: User = { id: `u_${Date.now()}`, name, email, role };
        set({ user, notifications: seedNotifications(role) });
        return user;
      },
      logout: () => set({ user: null, notifications: [] }),
      markAllRead: () =>
        set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
    }),
    { name: "lms-auth" },
  ),
);
