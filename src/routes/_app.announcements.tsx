import { createFileRoute } from "@tanstack/react-router";
import { Megaphone, Plus } from "lucide-react";
import { announcements, courses } from "@/lib/mock-data";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/store";

export const Route = createFileRoute("/_app/announcements")({ component: AnnouncementsPage });

function AnnouncementsPage() {
  const role = useAuth((s) => s.user!.role);
  return (
    <div>
      <PageHeader
        title="Announcements"
        subtitle="Stay up to date with the latest from your courses"
        action={role === "teacher" ? <Button><Plus className="size-4" /> New announcement</Button> : undefined}
      />
      <div className="space-y-4">
        {announcements.map((a) => {
          const course = courses.find((c) => c.id === a.courseId);
          return (
            <Card key={a.id} className="p-5 card-shadow hover:card-shadow-hover transition-all">
              <div className="flex items-start gap-4">
                <div className="size-11 rounded-xl bg-secondary/10 text-secondary grid place-items-center shrink-0">
                  <Megaphone className="size-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold">{a.title}</h3>
                    <Badge variant={a.priority === "urgent" ? "destructive" : a.priority === "general" ? "secondary" : "outline"} className="text-[10px] capitalize">
                      {a.priority}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {a.authorName} • {course?.title} • {new Date(a.date).toLocaleDateString()}
                  </div>
                  <p className="mt-3 text-sm">{a.body}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
