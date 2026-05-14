import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, BookOpen, FileText, ClipboardList, Megaphone,
  GraduationCap, User, Users, BarChart3, Settings, Activity, Inbox, Award,
} from "lucide-react";
import { motion } from "framer-motion";
import type { Role } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navByRole: Record<Role, NavItem[]> = {
  student: [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/courses", label: "My Courses", icon: BookOpen },
    { to: "/assignments", label: "Assignments", icon: FileText },
    { to: "/quizzes", label: "Quizzes", icon: ClipboardList },
    { to: "/announcements", label: "Announcements", icon: Megaphone },
    { to: "/results", label: "Results", icon: Award },
    { to: "/profile", label: "Profile", icon: User },
  ],
  teacher: [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/courses", label: "My Courses", icon: BookOpen },
    { to: "/assignments", label: "Assignments", icon: FileText },
    { to: "/quizzes", label: "Quizzes", icon: ClipboardList },
    { to: "/announcements", label: "Announcements", icon: Megaphone },
    { to: "/submissions", label: "Submissions", icon: Inbox },
    { to: "/profile", label: "Profile", icon: User },
  ],
  admin: [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/users", label: "Manage Users", icon: Users },
    { to: "/courses", label: "Manage Courses", icon: BookOpen },
    { to: "/activity", label: "System Activity", icon: Activity },
    { to: "/reports", label: "Reports", icon: BarChart3 },
    { to: "/settings", label: "Settings", icon: Settings },
  ],
};

export function Sidebar({ role }: { role: Role }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const items = navByRole[role];

  return (
    <aside className="hidden md:flex w-[260px] flex-col border-r bg-sidebar shrink-0 sticky top-0 h-screen">
      <div className="h-16 px-6 flex items-center gap-2 border-b">
        <div className="size-9 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center text-primary-foreground">
          <GraduationCap className="size-5" />
        </div>
        <div>
          <div className="font-bold tracking-tight">Lumen</div>
          <div className="label-caption text-muted-foreground">{role}</div>
        </div>
      </div>
      <nav className="p-3 space-y-1 flex-1 overflow-auto">
        {items.map((item) => {
          const active = pathname === item.to || pathname.startsWith(item.to + "/");
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId="activeNav"
                  className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/10">
        <div className="text-xs font-semibold">Lumen Pro</div>
        <p className="text-xs text-muted-foreground mt-1">Unlock advanced analytics & integrations.</p>
      </div>
    </aside>
  );
}

export function MobileTabBar({ role }: { role: Role }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const items = navByRole[role].slice(0, 5);
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-card/90 backdrop-blur border-t flex justify-around py-2">
      {items.map((item) => {
        const active = pathname === item.to;
        return (
          <Link key={item.to} to={item.to} className={cn(
            "flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-medium",
            active ? "text-primary" : "text-muted-foreground",
          )}>
            <item.icon className="size-5" />
            {item.label.split(" ")[0]}
          </Link>
        );
      })}
    </nav>
  );
}
