import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({ component: Forgot });

function Forgot() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <div className="min-h-screen gradient-auth grid place-items-center px-4">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <Link to="/login" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="size-4" /> Back to login
        </Link>
        <div className="glass card-shadow rounded-2xl p-8">
          {!sent ? (
            <>
              <h1 className="text-2xl font-bold">Forgot password?</h1>
              <p className="text-muted-foreground mt-1 text-sm">Enter your email and we'll send a reset link.</p>
              <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); toast.success("Reset link sent"); }}>
                <div className="space-y-1.5">
                  <Label>Email</Label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
                </div>
                <Button className="w-full h-11">Send reset link</Button>
              </form>
            </>
          ) : (
            <div className="text-center py-6">
              <div className="size-16 mx-auto rounded-2xl bg-success/15 grid place-items-center text-success mb-4">
                <Mail className="size-7" />
              </div>
              <h2 className="text-xl font-bold">Check your inbox</h2>
              <p className="text-sm text-muted-foreground mt-2">We've sent reset instructions to <span className="text-foreground font-medium">{email}</span></p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
