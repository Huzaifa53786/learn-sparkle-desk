import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Plus, LayoutGrid, List } from "lucide-react";
import { courses } from "@/lib/mock-data";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/courses")({ component: CoursesPage });

function CoursesPage() {
  const role = useAuth((s) => s.user!.role);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [q, setQ] = useState("");
  const filtered = courses.filter((c) => c.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHeader
        title={role === "admin" ? "Manage Courses" : "My Courses"}
        subtitle={role === "student" ? "Continue where you left off" : "Manage your teaching"}
        action={role !== "student" ? (
          <Button><Plus className="size-4" /> New course</Button>
        ) : undefined}
      />

      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses…" className="pl-9" />
        </div>
        <div className="flex gap-1 p-1 bg-muted rounded-lg">
          <button onClick={() => setView("grid")} className={cn("size-9 rounded-md grid place-items-center", view === "grid" && "bg-card shadow-sm")}>
            <LayoutGrid className="size-4" />
          </button>
          <button onClick={() => setView("list")} className={cn("size-9 rounded-md grid place-items-center", view === "list" && "bg-card shadow-sm")}>
            <List className="size-4" />
          </button>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((c) => (
            <Link to="/courses/$courseId" params={{ courseId: c.id }} key={c.id}>
              <Card className="overflow-hidden card-shadow hover:card-shadow-hover transition-all hover:-translate-y-1 group h-full">
                <div className={`h-32 bg-gradient-to-br ${c.color} relative`}>
                  <div className="absolute inset-0 bg-black/10" />
                  <Badge className="absolute top-3 left-3 bg-white/90 text-foreground hover:bg-white">{c.category}</Badge>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold group-hover:text-primary transition-colors">{c.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{c.teacherName}</p>
                  <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{c.description}</p>
                  <div className="mt-4 flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">{c.studentIds.length} students</span>
                    <span className="font-medium">{c.progress}% complete</span>
                  </div>
                  <Progress value={c.progress} className="h-1.5 mt-2" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card className="card-shadow divide-y">
          {filtered.map((c) => (
            <Link to="/courses/$courseId" params={{ courseId: c.id }} key={c.id} className="flex items-center gap-4 p-4 hover:bg-muted/40 transition-colors">
              <div className={`size-12 rounded-xl bg-gradient-to-br ${c.color}`} />
              <div className="flex-1 min-w-0">
                <div className="font-semibold">{c.title}</div>
                <div className="text-xs text-muted-foreground">{c.teacherName} • {c.category}</div>
              </div>
              <div className="hidden md:block w-32">
                <Progress value={c.progress} className="h-1.5" />
              </div>
              <Badge variant="outline">{c.studentIds.length} students</Badge>
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}
