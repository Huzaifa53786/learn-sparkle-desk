import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardList, Clock, ArrowRight } from "lucide-react";
import { quizzes, courses } from "@/lib/mock-data";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_app/quizzes")({ component: QuizzesPage });

function QuizzesPage() {
  return (
    <div>
      <PageHeader title="Quizzes" subtitle="Test your knowledge — start when you're ready" />
      <div className="grid sm:grid-cols-2 gap-5">
        {quizzes.map((q) => {
          const course = courses.find((c) => c.id === q.courseId);
          return (
            <Card key={q.id} className="p-6 card-shadow hover:card-shadow-hover transition-all hover:-translate-y-0.5">
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground grid place-items-center">
                  <ClipboardList className="size-6" />
                </div>
                <div className="flex-1">
                  <Badge variant="outline" className="text-[10px]">{course?.title}</Badge>
                  <h3 className="font-bold text-lg mt-1.5">{q.title}</h3>
                  <div className="flex gap-4 text-xs text-muted-foreground mt-2">
                    <span className="flex items-center gap-1"><Clock className="size-3" /> {q.timeLimitMin} min</span>
                    <span>{q.questions.length} questions</span>
                    <span>{q.questions.length * 10} marks</span>
                  </div>
                </div>
              </div>
              <Button asChild className="w-full mt-5">
                <Link to="/quiz/$quizId" params={{ quizId: q.id }}>Start quiz <ArrowRight className="size-4" /></Link>
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
