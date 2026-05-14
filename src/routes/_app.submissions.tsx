import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export const Route = createFileRoute("/_app/submissions")({ component: SubmissionsPage });

const subs = [
  { student: "Ava Chen", assignment: "Sorting benchmark report", at: "May 12, 14:22", grade: "" },
  { student: "Noah Patel", assignment: "Graph traversal exercise", at: "May 12, 11:08", grade: "" },
  { student: "Liam Park", assignment: "Sorting benchmark report", at: "May 11, 22:46", grade: "85" },
  { student: "Maya Singh", assignment: "Matrix transformations", at: "May 11, 09:14", grade: "44" },
];

function SubmissionsPage() {
  return (
    <div>
      <PageHeader title="Submissions" subtitle="Grade student work" />
      <Card className="card-shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/40">
            <tr className="text-left label-caption text-xs text-muted-foreground">
              <th className="px-5 py-3">Student</th>
              <th className="px-5 py-3">Assignment</th>
              <th className="px-5 py-3">Submitted</th>
              <th className="px-5 py-3">Grade</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {subs.map((s, i) => (
              <tr key={i} className="border-t hover:bg-muted/20">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <Avatar className="size-8"><AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground text-xs">
                      {s.student.split(" ").map((x) => x[0]).join("")}
                    </AvatarFallback></Avatar>
                    {s.student}
                  </div>
                </td>
                <td className="px-5 py-3">{s.assignment}</td>
                <td className="px-5 py-3 text-muted-foreground">{s.at}</td>
                <td className="px-5 py-3"><Input defaultValue={s.grade} placeholder="—" className="w-20 h-9" /></td>
                <td className="px-5 py-3 flex gap-2">
                  <Button variant="ghost" size="icon"><Download className="size-4" /></Button>
                  <Button size="sm">Save</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
