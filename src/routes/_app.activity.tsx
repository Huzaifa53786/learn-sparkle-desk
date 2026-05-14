import { createFileRoute } from "@tanstack/react-router";
import { Activity, LogIn, Upload, ClipboardList, FileText } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/_app/activity")({ component: ActivityPage });

const events = [
  { t: "2m ago", type: "login", who: "ava@student.io", text: "Signed in", icon: LogIn },
  { t: "10m ago", type: "quiz", who: "Noah Patel", text: "Submitted Algorithms Basics quiz (87%)", icon: ClipboardList },
  { t: "32m ago", type: "upload", who: "Dr. Maya Rivera", text: "Uploaded lecture: Graph Algorithms", icon: Upload },
  { t: "1h ago", type: "submission", who: "Liam Park", text: "Submitted Sorting benchmark report", icon: FileText },
  { t: "2h ago", type: "login", who: "admin@lms.io", text: "Signed in", icon: LogIn },
  { t: "3h ago", type: "quiz", who: "Maya Singh", text: "Submitted Design Foundations quiz (92%)", icon: ClipboardList },
];

function ActivityPage() {
  return (
    <div>
      <PageHeader title="System Activity" subtitle="Real-time activity across the platform" />
      <Card className="p-6 card-shadow">
        <div className="space-y-4">
          {events.map((e, i) => (
            <div key={i} className="flex gap-4 pb-4 border-b last:border-b-0 last:pb-0">
              <div className="size-10 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">
                <e.icon className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm"><span className="font-semibold">{e.who}</span> — {e.text}</div>
                <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1.5">
                  <Activity className="size-3" /> {e.t}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
