import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, MoreVertical } from "lucide-react";
import { users } from "@/lib/mock-data";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";

export const Route = createFileRoute("/_app/users")({ component: UsersPage });

const allUsers = [
  ...users,
  { id: "s3", name: "Liam Park", email: "liam@student.io", role: "student" as const },
  { id: "s4", name: "Maya Singh", email: "maya.s@student.io", role: "student" as const },
  { id: "s5", name: "Diego Ramos", email: "diego@student.io", role: "student" as const },
  { id: "t3", name: "Dr. Eun Lee", email: "eun@teacher.io", role: "teacher" as const },
];

function UsersPage() {
  const [q, setQ] = useState("");
  const filtered = allUsers.filter((u) => u.name.toLowerCase().includes(q.toLowerCase()) || u.email.includes(q));
  return (
    <div>
      <PageHeader title="Manage Users" subtitle="View, edit, and manage platform users"
        action={<Button><Plus className="size-4" /> Add user</Button>} />
      <Card className="card-shadow overflow-hidden">
        <div className="p-4 border-b flex gap-3">
          <div className="flex-1 relative">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email" className="pl-9" />
          </div>
          <Button variant="outline">Export CSV</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40">
              <tr className="text-left text-xs label-caption text-muted-foreground">
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-t hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="size-9">
                        <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground text-xs">
                          {u.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{u.name}</div>
                        <div className="text-xs text-muted-foreground">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={u.role === "admin" ? "destructive" : u.role === "teacher" ? "secondary" : "outline"} className="capitalize">{u.role}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <span className="size-1.5 rounded-full bg-success" /> Active
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">Jan 12, 2026</td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" size="icon"><MoreVertical className="size-4" /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
