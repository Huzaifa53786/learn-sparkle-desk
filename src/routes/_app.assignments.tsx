import { createFileRoute } from "@tanstack/react-router";
import { Upload, FileText, Clock, Plus } from "lucide-react";
import { useState } from "react";
import { assignments, courses } from "@/lib/mock-data";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/assignments")({ component: AssignmentsPage });

function AssignmentsPage() {
  const role = useAuth((s) => s.user!.role);
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div>
      <PageHeader
        title="Assignments"
        subtitle={role === "student" ? "Submit your work and track grades" : "Review and grade submissions"}
        action={role !== "student" ? <Button><Plus className="size-4" /> New assignment</Button> : undefined}
      />
      <div className="space-y-3">
        {assignments.map((a) => {
          const course = courses.find((c) => c.id === a.courseId);
          return (
            <Card key={a.id} className="p-5 card-shadow hover:card-shadow-hover transition-all">
              <div className="flex items-start gap-4">
                <div className="size-11 rounded-xl bg-warning/15 text-warning-foreground grid place-items-center shrink-0">
                  <FileText className="size-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold">{a.title}</h3>
                    <Badge variant="outline" className="text-[10px]">{course?.title}</Badge>
                    <Badge variant={a.status === "graded" ? "default" : a.status === "submitted" ? "secondary" : "outline"}>
                      {a.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{a.description}</p>
                  <div className="flex gap-4 text-xs text-muted-foreground mt-2">
                    <span className="flex items-center gap-1"><Clock className="size-3" /> Due {new Date(a.deadline).toLocaleDateString()}</span>
                    <span>{a.marks} marks</span>
                    {a.grade !== undefined && <span className="text-success font-medium">Grade: {a.grade}/{a.marks}</span>}
                  </div>
                </div>
                <Dialog open={open === a.id} onOpenChange={(v) => setOpen(v ? a.id : null)}>
                  <DialogTrigger asChild>
                    <Button size="sm">{role === "student" ? (a.status === "pending" ? "Submit" : "View") : "Review"}</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{a.title}</DialogTitle>
                      <DialogDescription>Due {new Date(a.deadline).toLocaleDateString()} • {a.marks} marks</DialogDescription>
                    </DialogHeader>
                    <div className="border-2 border-dashed rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                      <Upload className="size-8 mx-auto text-muted-foreground" />
                      <p className="text-sm mt-2 font-medium">Drop your file here</p>
                      <p className="text-xs text-muted-foreground mt-1">PDF, DOCX, PPT, PNG — up to 50MB</p>
                    </div>
                    <Button onClick={() => { setOpen(null); toast.success("Submission received"); }}>Submit assignment</Button>
                  </DialogContent>
                </Dialog>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
