import { Bell, Search, LogOut, Sun, Moon } from "lucide-react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/store";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function Topbar() {
  const { user, logout, notifications, markAllRead } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  const unread = notifications.filter((n) => !n.read).length;
  const crumbs = pathname.split("/").filter(Boolean);

  return (
    <header className="h-16 sticky top-0 z-20 bg-background/80 backdrop-blur border-b flex items-center px-4 md:px-6 gap-4">
      <div className="flex-1 flex items-center gap-3 min-w-0">
        <nav className="text-sm text-muted-foreground hidden sm:flex items-center gap-1.5">
          {crumbs.length === 0 ? <span>Home</span> : crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <span className="opacity-50">/</span>}
              <span className={cn(i === crumbs.length - 1 && "text-foreground font-medium capitalize")}>{c}</span>
            </span>
          ))}
        </nav>
      </div>
      <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-muted/60 w-72">
        <Search className="size-4 text-muted-foreground" />
        <input
          placeholder="Search courses, lectures…"
          className="bg-transparent outline-none text-sm flex-1 placeholder:text-muted-foreground"
        />
        <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-background border text-muted-foreground">⌘K</kbd>
      </div>
      <Button variant="ghost" size="icon" onClick={() => setDark((v) => !v)} className="rounded-full">
        {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full relative">
            <Bell className="size-4" />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 size-4 rounded-full bg-destructive text-destructive-foreground text-[10px] font-semibold grid place-items-center">
                {unread}
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80 p-0">
          <div className="flex items-center justify-between p-3 border-b">
            <div className="font-semibold text-sm">Notifications</div>
            <button onClick={markAllRead} className="text-xs text-primary hover:underline">Mark all read</button>
          </div>
          <div className="max-h-80 overflow-auto">
            {notifications.length === 0 && (
              <div className="p-6 text-center text-sm text-muted-foreground">No notifications</div>
            )}
            {notifications.map((n) => (
              <div key={n.id} className={cn(
                "p-3 border-b last:border-b-0 flex gap-3 hover:bg-muted/40 transition-colors",
                !n.read && "bg-primary/5",
              )}>
                <div className={cn(
                  "size-2 rounded-full mt-1.5 shrink-0",
                  n.type === "assignment" && "bg-warning",
                  n.type === "quiz" && "bg-primary",
                  n.type === "graded" && "bg-success",
                  n.type === "announcement" && "bg-secondary",
                  n.type === "system" && "bg-muted-foreground",
                )} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm">{n.message}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-full hover:bg-muted/60 p-1 pr-3 transition-colors">
            <Avatar className="size-8">
              <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground text-xs font-semibold">
                {user?.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
              </AvatarFallback>
            </Avatar>
            <span className="hidden md:inline text-sm font-medium">{user?.name}</span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <div className="text-sm">{user?.name}</div>
            <div className="text-xs text-muted-foreground font-normal">{user?.email}</div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate({ to: "/profile" })}>Profile</DropdownMenuItem>
          <DropdownMenuItem onClick={() => navigate({ to: "/dashboard" })}>Dashboard</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => {
            logout();
            toast("Signed out — see you soon!");
            navigate({ to: "/login" });
          }}>
            <LogOut className="size-4 mr-2" /> Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
