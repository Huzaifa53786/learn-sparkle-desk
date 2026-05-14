import { createFileRoute } from "@tanstack/react-router";
import { Download, FileBarChart2 } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area } from "recharts";

export const Route = createFileRoute("/_app/reports")({ component: ReportsPage });

const reports = [
  { name: "User Activity", desc: "Logins, sessions, engagement", count: "1,242 events" },
  { name: "Course Engagement", desc: "Enrollments, completion rates", count: "9 courses" },
  { name: "Quiz Performance", desc: "Scores and pass rates by quiz", count: "37 attempts" },
  { name: "Assignment Completion", desc: "Submission rates and grades", count: "84%" },
];

const trend = Array.from({ length: 12 }).map((_, i) => ({
  m: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i],
  enroll: 20 + Math.round(Math.sin(i / 2) * 8 + i * 1.5),
}));

const scoreDist = [
  { bucket: "0-50", n: 4 }, { bucket: "50-65", n: 9 }, { bucket: "65-80", n: 18 },
  { bucket: "80-90", n: 22 }, { bucket: "90-100", n: 14 },
];

function ReportsPage() {
  return (
    <div>
      <PageHeader title="Reports" subtitle="Insights across your platform" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reports.map((r) => (
          <Card key={r.name} className="p-5 card-shadow hover:card-shadow-hover transition-all">
            <div className="size-10 rounded-xl bg-primary/10 text-primary grid place-items-center mb-3">
              <FileBarChart2 className="size-5" />
            </div>
            <h3 className="font-semibold">{r.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{r.desc}</p>
            <div className="text-xs text-primary font-medium mt-3">{r.count}</div>
            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm" className="flex-1"><Download className="size-3" /> PDF</Button>
              <Button variant="outline" size="sm" className="flex-1"><Download className="size-3" /> CSV</Button>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <Card className="p-5 card-shadow">
          <h3 className="font-bold">Enrollment trend</h3>
          <div className="h-64 mt-4">
            <ResponsiveContainer>
              <AreaChart data={trend}>
                <defs>
                  <linearGradient id="ar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.54 0.22 280)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.54 0.22 280)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 255)" />
                <XAxis dataKey="m" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Area type="monotone" dataKey="enroll" stroke="oklch(0.54 0.22 280)" strokeWidth={2.5} fill="url(#ar)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5 card-shadow">
          <h3 className="font-bold">Quiz score distribution</h3>
          <div className="h-64 mt-4">
            <ResponsiveContainer>
              <BarChart data={scoreDist}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 255)" />
                <XAxis dataKey="bucket" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Bar dataKey="n" fill="oklch(0.58 0.24 295)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
