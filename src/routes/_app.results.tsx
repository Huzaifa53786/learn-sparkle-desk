import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";

export const Route = createFileRoute("/_app/results")({ component: ResultsPage });

const results = [
  { title: "Algorithms Basics quiz", course: "Intro to Algorithms", score: 87, max: 100, grade: "B" },
  { title: "Design Foundations quiz", course: "Modern Web Design", score: 92, max: 100, grade: "A" },
  { title: "Design system audit", course: "Modern Web Design", score: 72, max: 80, grade: "B" },
  { title: "Matrix transformations", course: "Linear Algebra", score: 44, max: 50, grade: "A" },
];

function ResultsPage() {
  const avg = Math.round(results.reduce((s, r) => s + (r.score / r.max) * 100, 0) / results.length);
  return (
    <div>
      <PageHeader title="My Results" subtitle="Your performance across assessments" />
      <Card className="p-6 card-shadow mb-6 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="flex items-center gap-4">
          <Award className="size-10" />
          <div>
            <div className="label-caption opacity-80">Overall average</div>
            <div className="text-4xl font-bold">{avg}%</div>
          </div>
        </div>
      </Card>
      <Card className="card-shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/40">
            <tr className="text-left label-caption text-muted-foreground text-xs">
              <th className="px-5 py-3">Assessment</th>
              <th className="px-5 py-3">Course</th>
              <th className="px-5 py-3">Score</th>
              <th className="px-5 py-3">Grade</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => {
              const pct = Math.round((r.score / r.max) * 100);
              return (
                <tr key={r.title} className="border-t">
                  <td className="px-5 py-4 font-medium">{r.title}</td>
                  <td className="px-5 py-4 text-muted-foreground">{r.course}</td>
                  <td className="px-5 py-4">{r.score}/{r.max} <span className="text-muted-foreground">({pct}%)</span></td>
                  <td className="px-5 py-4">
                    <Badge className={r.grade === "A" ? "bg-success text-success-foreground" : "bg-primary text-primary-foreground"}>
                      {r.grade}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
