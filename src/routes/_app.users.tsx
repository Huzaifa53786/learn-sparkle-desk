import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, MoreVertical, Download, UserPlus, Mail, Shield, Trash2, Users as UsersIcon, GraduationCap, BookOpen } from "lucide-react";
import { users } from "@/lib/mock-data";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useMemo, useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/users")({ component: UsersPage });

type Status = "active" | "invited" | "suspended";
interface Row {
  id: string; name: string; email: string;
  role: "student" | "teacher" | "admin";
  status: Status; joined: string; lastActive: string;
}

const seed: Row[] = [
  ...users.map((u, i) => ({
    id: u.id, name: u.name, email: u.email, role: u.role,
    status: "active" as Status,
    joined: ["Jan 12, 2026", "Feb 03, 2026", "Nov 21, 2025", "Mar 15, 2026", "Oct 02, 2025"][i] ?? "Jan 12, 2026",
    lastActive: ["2m ago", "1h ago", "yesterday", "3d ago", "just now"][i] ?? "—",
  })),
  { id: "s3", name: "Liam Park", email: "liam@student.io", role: "student", status: "active", joined: "Apr 02, 2026", lastActive: "10m ago" },
  { id: "s4", name: "Maya Singh", email: "maya.s@student.io", role: "student", status: "invited", joined: "May 14, 2026", lastActive: "—" },
  { id: "s5", name: "Diego Ramos", email: "diego@student.io", role: "student", status: "active", joined: "Feb 28, 2026", lastActive: "4h ago" },
  { id: "s6", name: "Hana Okafor", email: "hana@student.io", role: "student", status: "suspended", joined: "Dec 11, 2025", lastActive: "12d ago" },
  { id: "t3", name: "Dr. Eun Lee", email: "eun@teacher.io", role: "teacher", status: "active", joined: "Sep 10, 2025", lastActive: "30m ago" },
  { id: "t4", name: "Prof. Owen Wright", email: "owen@teacher.io", role: "teacher", status: "invited", joined: "May 06, 2026", lastActive: "—" },
];

const statusStyle: Record<Status, string> = {
  active: "bg-success/15 text-success",
  invited: "bg-warning/15 text-warning",
  suspended: "bg-destructive/15 text-destructive",
};

function UsersPage() {
  const [rows, setRows] = useState<Row[]>(seed);
  const [q, setQ] = useState("");
  const [role, setRole] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => rows.filter((u) =>
    (role === "all" || u.role === role) &&
    (status === "all" || u.status === status) &&
    (q === "" || u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase()))
  ), [rows, q, role, status]);

  const counts = useMemo(() => ({
    total: rows.length,
    students: rows.filter((r) => r.role === "student").length,
    teachers: rows.filter((r) => r.role === "teacher").length,
    active: rows.filter((r) => r.status === "active").length,
  }), [rows]);

  const exportCsv = () => {
    const header = ["Name", "Email", "Role", "Status", "Joined", "Last active"];
    const lines = [header, ...filtered.map((u) => [u.name, u.email, u.role, u.status, u.joined, u.lastActive])]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([lines], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `users-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click(); URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length} users`);
  };

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((r) => r.id)));
  };
  const toggle = (id: string) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const removeRow = (id: string) => {
    setRows((rs) => rs.filter((r) => r.id !== id));
    toast.success("User removed");
  };
  const changeStatus = (id: string, s: Status) => {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status: s } : r)));
    toast.success(`Status updated`);
  };

  return (
    <div>
      <PageHeader
        title="Manage Users"
        subtitle="Search, filter, and manage every account on the platform"
        action={
          <div className="flex gap-2">
            <Button variant="outline" onClick={exportCsv}><Download className="size-4" /> Export CSV</Button>
            <AddUserDialog onAdd={(u) => setRows((rs) => [{ ...u, id: `u_${Date.now()}` }, ...rs])} />
          </div>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard icon={UsersIcon} label="Total users" value={counts.total} tint="primary" />
        <StatCard icon={GraduationCap} label="Students" value={counts.students} tint="secondary" />
        <StatCard icon={BookOpen} label="Teachers" value={counts.teachers} tint="warning" />
        <StatCard icon={Shield} label="Active" value={counts.active} tint="success" />
      </div>

      <Card className="card-shadow overflow-hidden">
        <div className="p-4 border-b flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email…" className="pl-9" />
          </div>
          <div className="flex gap-2">
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All roles</SelectItem>
                <SelectItem value="student">Students</SelectItem>
                <SelectItem value="teacher">Teachers</SelectItem>
                <SelectItem value="admin">Admins</SelectItem>
              </SelectContent>
            </Select>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="invited">Invited</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {selected.size > 0 && (
          <div className="px-4 py-2.5 bg-primary/5 border-b flex items-center justify-between text-sm">
            <span className="font-medium">{selected.size} selected</span>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost"><Mail className="size-4" /> Email</Button>
              <Button size="sm" variant="ghost" className="text-destructive"
                onClick={() => { setRows((rs) => rs.filter((r) => !selected.has(r.id))); setSelected(new Set()); toast.success("Users removed"); }}>
                <Trash2 className="size-4" /> Delete
              </Button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40">
              <tr className="text-left text-xs label-caption text-muted-foreground">
                <th className="px-4 py-3 w-10">
                  <input type="checkbox" checked={selected.size > 0 && selected.size === filtered.length} onChange={toggleAll}
                    className="rounded border-input cursor-pointer" />
                </th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Last active</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-t hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <input type="checkbox" checked={selected.has(u.id)} onChange={() => toggle(u.id)}
                      className="rounded border-input cursor-pointer" />
                  </td>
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
                    <span className={`inline-flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusStyle[u.status]}`}>
                      <span className="size-1.5 rounded-full bg-current" /> {u.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{u.joined}</td>
                  <td className="px-4 py-3 text-muted-foreground">{u.lastActive}</td>
                  <td className="px-4 py-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon"><MoreVertical className="size-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem><Mail className="size-4" /> Send email</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => changeStatus(u.id, "active")}>Activate</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => changeStatus(u.id, "suspended")}>Suspend</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive" onClick={() => removeRow(u.id)}>
                          <Trash2 className="size-4" /> Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-12 text-center text-sm text-muted-foreground">No users match your filters</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-3 border-t text-xs text-muted-foreground flex justify-between">
          <span>Showing {filtered.length} of {rows.length}</span>
          <span>Updated just now</span>
        </div>
      </Card>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, tint }: {
  icon: React.ComponentType<{ className?: string }>; label: string; value: number;
  tint: "primary" | "secondary" | "success" | "warning";
}) {
  const tintMap = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
  };
  return (
    <Card className="p-4 card-shadow">
      <div className="flex items-center gap-3">
        <div className={`size-10 rounded-xl grid place-items-center ${tintMap[tint]}`}><Icon className="size-5" /></div>
        <div>
          <div className="text-2xl font-bold leading-none">{value}</div>
          <div className="text-xs text-muted-foreground mt-1">{label}</div>
        </div>
      </div>
    </Card>
  );
}

function AddUserDialog({ onAdd }: { onAdd: (u: Omit<Row, "id">) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Row["role"]>("student");
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button><UserPlus className="size-4" /> Add user</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Invite new user</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <div className="space-y-1.5"><Label>Full name</Label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" /></div>
          <div className="space-y-1.5"><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@school.edu" /></div>
          <div className="space-y-1.5">
            <Label>Role</Label>
            <Select value={role} onValueChange={(v) => setRole(v as Row["role"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="teacher">Teacher</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => {
            if (!name || !email) { toast.error("Name and email required"); return; }
            onAdd({ name, email, role, status: "invited", joined: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }), lastActive: "—" });
            toast.success(`Invite sent to ${email}`);
            setOpen(false); setName(""); setEmail("");
          }}>Send invite</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
