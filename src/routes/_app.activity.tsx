import { createFileRoute } from "@tanstack/react-router";
import { Activity, LogIn, Upload, ClipboardList, FileText, Search, Download, Filter, AlertTriangle, UserPlus, Settings as SettingsIcon } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMemo, useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/activity")({ component: ActivityPage });

type EventType = "login" | "quiz" | "upload" | "submission" | "user" | "system" | "security";

interface Event {
  id: string;
  ts: Date;
  type: EventType;
  who: string;
  email: string;
  text: string;
  ip: string;
  severity: "info" | "warning" | "critical";
}

const meta: Record<EventType, { icon: React.ComponentType<{ className?: string }>; tint: string; label: string }> = {
  login:      { icon: LogIn,         tint: "bg-primary/10 text-primary",       label: "Login" },
  quiz:       { icon: ClipboardList, tint: "bg-secondary/10 text-secondary",   label: "Quiz" },
  upload:     { icon: Upload,        tint: "bg-warning/15 text-warning",       label: "Upload" },
  submission: { icon: FileText,      tint: "bg-success/15 text-success",       label: "Submission" },
  user:       { icon: UserPlus,      tint: "bg-primary/10 text-primary",       label: "User" },
  system:     { icon: SettingsIcon,  tint: "bg-muted text-muted-foreground",   label: "System" },
  security:   { icon: AlertTriangle, tint: "bg-destructive/10 text-destructive", label: "Security" },
};

const ago = (mins: number) => new Date(Date.now() - mins * 60_000);

const seed: Event[] = [
  { id: "e1", ts: ago(2),    type: "login",      who: "Ava Chen",         email: "ava@student.io",    text: "Signed in from Chrome on macOS",            ip: "192.168.1.42",  severity: "info" },
  { id: "e2", ts: ago(10),   type: "quiz",       who: "Noah Patel",       email: "noah@student.io",   text: "Submitted Algorithms Basics quiz — 87%",     ip: "10.0.0.15",     severity: "info" },
  { id: "e3", ts: ago(32),   type: "upload",     who: "Dr. Maya Rivera",  email: "maya@teacher.io",   text: "Uploaded lecture: Graph Algorithms (42 MB)", ip: "172.16.0.8",    severity: "info" },
  { id: "e4", ts: ago(60),   type: "submission", who: "Liam Park",        email: "liam@student.io",   text: "Submitted Sorting benchmark report",         ip: "192.168.1.88",  severity: "info" },
  { id: "e5", ts: ago(120),  type: "login",      who: "Admin Root",       email: "admin@lms.io",      text: "Signed in from Safari on iPad",              ip: "10.0.0.1",      severity: "info" },
  { id: "e6", ts: ago(180),  type: "quiz",       who: "Maya Singh",       email: "maya.s@student.io", text: "Submitted Design Foundations quiz — 92%",    ip: "10.0.0.22",     severity: "info" },
  { id: "e7", ts: ago(240),  type: "security",   who: "Hana Okafor",      email: "hana@student.io",   text: "5 failed login attempts — account locked",   ip: "203.0.113.7",   severity: "critical" },
  { id: "e8", ts: ago(300),  type: "user",       who: "Admin Root",       email: "admin@lms.io",      text: "Invited Prof. Owen Wright as teacher",       ip: "10.0.0.1",      severity: "info" },
  { id: "e9", ts: ago(420),  type: "system",     who: "System",           email: "system",            text: "Nightly backup completed — 1.2 GB",          ip: "—",             severity: "info" },
  { id: "e10", ts: ago(720), type: "upload",     who: "Prof. James Cole", email: "james@teacher.io",  text: "Replaced Linear Algebra syllabus",           ip: "172.16.0.12",   severity: "warning" },
  { id: "e11", ts: ago(960), type: "security",   who: "System",           email: "system",            text: "Suspicious access pattern flagged",          ip: "198.51.100.4",  severity: "warning" },
  { id: "e12", ts: ago(1440),type: "user",       who: "Admin Root",       email: "admin@lms.io",      text: "Suspended account hana@student.io",          ip: "10.0.0.1",      severity: "warning" },
];

const fmtRelative = (d: Date) => {
  const diff = Math.floor((Date.now() - d.getTime()) / 60000);
  if (diff < 1) return "just now";
  if (diff < 60) return `${diff}m ago`;
  if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
  return `${Math.floor(diff / 1440)}d ago`;
};

const sevDot: Record<Event["severity"], string> = {
  info: "bg-muted-foreground/40",
  warning: "bg-warning",
  critical: "bg-destructive",
};

function ActivityPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("all");
  const [sev, setSev] = useState<string>("all");
  const [range, setRange] = useState<string>("24h");

  const filtered = useMemo(() => {
    const cutoff = range === "1h" ? 60 : range === "24h" ? 1440 : range === "7d" ? 10080 : Infinity;
    const min = Date.now() - cutoff * 60_000;
    return seed.filter((e) =>
      e.ts.getTime() >= min &&
      (type === "all" || e.type === type) &&
      (sev === "all" || e.severity === sev) &&
      (q === "" || `${e.who} ${e.email} ${e.text} ${e.ip}`.toLowerCase().includes(q.toLowerCase()))
    );
  }, [q, type, sev, range]);

  const exportCsv = () => {
    const header = ["Timestamp", "Type", "Severity", "User", "Email", "Description", "IP"];
    const lines = [header, ...filtered.map((e) => [e.ts.toISOString(), e.type, e.severity, e.who, e.email, e.text, e.ip])]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([lines], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `activity-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click(); URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length} events`);
  };

  return (
    <div>
      <PageHeader
        title="System Activity"
        subtitle="Searchable audit log across the entire platform"
        action={<Button variant="outline" onClick={exportCsv}><Download className="size-4" /> Export CSV</Button>}
      />

      <Card className="card-shadow overflow-hidden">
        <div className="p-4 border-b flex flex-col lg:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by user, email, IP, or description…" className="pl-9" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="w-[150px]"><Filter className="size-3.5" /><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                {Object.entries(meta).map(([k, m]) => <SelectItem key={k} value={k}>{m.label}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={sev} onValueChange={setSev}>
              <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All severity</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
            <Select value={range} onValueChange={setRange}>
              <SelectTrigger className="w-[130px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">Last hour</SelectItem>
                <SelectItem value="24h">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="all">All time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="divide-y">
          {filtered.map((e) => {
            const m = meta[e.type];
            return (
              <div key={e.id} className="flex gap-4 px-5 py-4 hover:bg-muted/30 transition-colors">
                <div className={`size-10 rounded-xl grid place-items-center shrink-0 ${m.tint}`}>
                  <m.icon className="size-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm">{e.who}</span>
                    <Badge variant="outline" className="text-[10px]">{m.label}</Badge>
                    {e.severity !== "info" && (
                      <span className={`inline-flex items-center gap-1 text-[10px] font-medium capitalize px-2 py-0.5 rounded-full ${
                        e.severity === "critical" ? "bg-destructive/10 text-destructive" : "bg-warning/15 text-warning"
                      }`}>
                        <span className={`size-1.5 rounded-full ${sevDot[e.severity]}`} /> {e.severity}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-foreground/80 mt-0.5 truncate">{e.text}</p>
                  <div className="flex gap-3 text-xs text-muted-foreground mt-1 flex-wrap">
                    <span className="flex items-center gap-1"><Activity className="size-3" /> {fmtRelative(e.ts)}</span>
                    <span>·</span>
                    <span className="font-mono">{e.email}</span>
                    <span>·</span>
                    <span className="font-mono">{e.ip}</span>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-16 text-center text-sm text-muted-foreground">No activity matches your filters</div>
          )}
        </div>
        <div className="p-3 border-t text-xs text-muted-foreground flex justify-between">
          <span>Showing {filtered.length} of {seed.length} events</span>
          <span>Live · refreshed just now</span>
        </div>
      </Card>
    </div>
  );
}
