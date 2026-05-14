import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/store";
import type { Role } from "@/lib/mock-data";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/register")({ component: RegisterPage });

function RegisterPage() {
  const navigate = useNavigate();
  const register = useAuth((s) => s.register);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState<Role>("student");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) { toast.error("Please fill in name and email"); return; }
    if (password !== confirm) { toast.error("Passwords don't match"); return; }
    register(name, email, role);
    toast.success("Account created — welcome!");
    navigate({ to: "/dashboard" });
  };

  const roles: Role[] = ["student", "teacher", "admin"];

  return (
    <div className="min-h-screen gradient-auth flex items-center justify-center px-4 py-10">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex size-12 rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground items-center justify-center mb-4">
            <GraduationCap className="size-6" />
          </div>
          <h1 className="text-3xl font-bold">Create your account</h1>
          <p className="text-muted-foreground mt-1">Join Lumen in seconds</p>
        </div>

        <form onSubmit={submit} className="glass rounded-2xl p-6 card-shadow space-y-4">
          <div className="grid grid-cols-3 gap-1 p-1 bg-muted/60 rounded-xl">
            {roles.map((r) => (
              <button key={r} type="button" onClick={() => setRole(r)}
                className={cn("py-2 text-sm rounded-lg font-medium capitalize transition-all",
                  role === r ? "bg-card shadow-sm" : "text-muted-foreground")}>
                {r}
              </button>
            ))}
          </div>
          <div className="space-y-1.5">
            <Label>Full name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
          </div>
          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Password</Label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Confirm</Label>
              <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </div>
          </div>
          <label className="flex items-start gap-2 text-sm text-muted-foreground">
            <input type="checkbox" className="mt-0.5" defaultChecked />
            I agree to the Terms of Service and Privacy Policy
          </label>
          <Button type="submit" className="w-full h-11 font-semibold">Create account</Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
