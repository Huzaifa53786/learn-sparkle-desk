import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/store";
import type { Role } from "@/lib/mock-data";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/login")({ component: LoginPage });

const roles: { value: Role; label: string; sample: string }[] = [
  { value: "student", label: "Student", sample: "ava@student.io" },
  { value: "teacher", label: "Teacher", sample: "maya@teacher.io" },
  { value: "admin", label: "Admin", sample: "admin@lms.io" },
];

function LoginPage() {
  const navigate = useNavigate();
  const login = useAuth((s) => s.login);
  const [role, setRole] = useState<Role>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const u = login(email || roles.find((r) => r.value === role)!.sample, role);
    if (!u) {
      toast.error("No account found for that role");
      return;
    }
    toast.success(`Welcome back, ${u.name.split(" ")[0]}!`);
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen gradient-auth flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex size-12 rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground items-center justify-center mb-4">
            <GraduationCap className="size-6" />
          </div>
          <h1 className="text-3xl font-bold">Welcome to Lumen</h1>
          <p className="text-muted-foreground mt-1">Sign in to continue your learning journey</p>
        </div>

        <div className="glass rounded-2xl p-6 card-shadow">
          <div className="grid grid-cols-3 gap-1 p-1 bg-muted/60 rounded-xl mb-5">
            {roles.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setRole(r.value)}
                className={cn(
                  "py-2 text-sm rounded-lg font-medium transition-all",
                  role === r.value ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email" type="email"
                placeholder={roles.find((r) => r.value === role)!.sample}
                value={email} onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <Label htmlFor="password">Password</Label>
                <Link to="/forgot-password" className="text-xs text-primary hover:underline">Forgot?</Link>
              </div>
              <Input id="password" type="password" placeholder="••••••••"
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" className="rounded border-input" defaultChecked />
              Remember me
            </label>
            <Button type="submit" className="w-full h-11 text-base font-semibold">
              Sign in as {roles.find((r) => r.value === role)!.label}
            </Button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-border" />
            <span className="label-caption text-muted-foreground">Or continue with</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" type="button">
              <svg className="size-4" viewBox="0 0 24 24"><path fill="currentColor" d="M21.35 11.1h-9.17v2.92h5.27c-.23 1.42-1.66 4.16-5.27 4.16-3.17 0-5.76-2.62-5.76-5.85S8.99 6.48 12.18 6.48c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.84 3.93 14.7 3 12.18 3 6.96 3 2.74 7.21 2.74 12.43s4.22 9.43 9.44 9.43c5.45 0 9.06-3.83 9.06-9.21 0-.62-.07-1.09-.16-1.55Z"/></svg>
              Google
            </Button>
            <Button variant="outline" type="button">
              <Github className="size-4" /> GitHub
            </Button>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          New here? <Link to="/register" className="text-primary font-medium hover:underline">Create an account</Link>
        </p>
      </motion.div>
    </div>
  );
}
