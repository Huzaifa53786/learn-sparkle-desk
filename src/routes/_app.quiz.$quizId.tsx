import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { quizzes } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/quiz/$quizId")({ component: QuizAttempt });

type Phase = "intro" | "running" | "results";

function QuizAttempt() {
  const { quizId } = Route.useParams();
  const navigate = useNavigate();
  const quiz = useMemo(() => quizzes.find((q) => q.id === quizId), [quizId]);
  const [phase, setPhase] = useState<Phase>("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (phase !== "running" || !quiz) return;
    const t = setInterval(() => {
      setTimeLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          setPhase("results");
          toast.warning("Time's up — quiz auto-submitted");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase, quiz]);

  if (!quiz) return <div>Quiz not found</div>;

  const start = () => {
    setTimeLeft(quiz.timeLimitMin * 60);
    setAnswers({});
    setCurrent(0);
    setPhase("running");
  };

  const total = quiz.questions.length;
  const q = quiz.questions[current];
  const totalSec = quiz.timeLimitMin * 60;
  const pct = totalSec > 0 ? (timeLeft / totalSec) * 100 : 0;
  const timerColor = pct < 10 ? "text-destructive" : pct < 20 ? "text-warning-foreground" : "text-foreground";
  const mm = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const ss = (timeLeft % 60).toString().padStart(2, "0");

  if (phase === "intro") {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="p-8 card-shadow text-center">
          <Badge variant="outline">Ready to start</Badge>
          <h1 className="text-3xl font-bold mt-3">{quiz.title}</h1>
          <p className="text-muted-foreground mt-2">Read each question carefully. You can navigate freely between questions before submitting.</p>
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="p-4 rounded-xl bg-muted/40">
              <div className="label-caption text-muted-foreground">Time limit</div>
              <div className="text-2xl font-bold mt-1">{quiz.timeLimitMin} min</div>
            </div>
            <div className="p-4 rounded-xl bg-muted/40">
              <div className="label-caption text-muted-foreground">Questions</div>
              <div className="text-2xl font-bold mt-1">{total}</div>
            </div>
            <div className="p-4 rounded-xl bg-muted/40">
              <div className="label-caption text-muted-foreground">Total marks</div>
              <div className="text-2xl font-bold mt-1">{total * 10}</div>
            </div>
          </div>
          <Button className="mt-8 h-12 px-10" onClick={start}>Start quiz</Button>
        </Card>
      </div>
    );
  }

  if (phase === "results") {
    const correct = quiz.questions.filter((qq) => answers[qq.id] === qq.correctIndex).length;
    const score = Math.round((correct / total) * 100);
    const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 50 ? "D" : "F";
    const tone = score >= 75 ? "text-success" : score >= 50 ? "text-warning-foreground" : "text-destructive";
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Card className="p-8 card-shadow text-center">
          <div className={cn("text-7xl font-bold", tone)}>{grade}</div>
          <div className="text-3xl font-bold mt-2">{correct} / {total}</div>
          <div className="text-muted-foreground mt-1">{score}% score</div>
          <div className="grid grid-cols-3 gap-4 mt-8 text-sm">
            <div><div className="label-caption text-muted-foreground">Correct</div><div className="text-xl font-bold text-success mt-1">{correct}</div></div>
            <div><div className="label-caption text-muted-foreground">Incorrect</div><div className="text-xl font-bold text-destructive mt-1">{total - correct - (total - Object.keys(answers).length)}</div></div>
            <div><div className="label-caption text-muted-foreground">Skipped</div><div className="text-xl font-bold text-muted-foreground mt-1">{total - Object.keys(answers).length}</div></div>
          </div>
          <div className="flex justify-center gap-3 mt-8">
            <Button variant="outline" onClick={start}><RotateCcw className="size-4" /> Retake</Button>
            <Button onClick={() => navigate({ to: "/quizzes" })}>Done</Button>
          </div>
        </Card>
        <Card className="p-6 card-shadow">
          <h3 className="font-bold mb-4">Review your answers</h3>
          <div className="space-y-4">
            {quiz.questions.map((qq, i) => {
              const ans = answers[qq.id];
              const ok = ans === qq.correctIndex;
              return (
                <div key={qq.id} className="border-l-4 pl-4 py-1" style={{ borderColor: ok ? "var(--success)" : "var(--destructive)" }}>
                  <div className="flex items-start gap-2">
                    {ok ? <CheckCircle2 className="size-5 text-success shrink-0 mt-0.5" /> : <XCircle className="size-5 text-destructive shrink-0 mt-0.5" />}
                    <div className="flex-1">
                      <div className="font-medium">{i + 1}. {qq.text}</div>
                      <div className="text-sm mt-1">
                        <span className="text-muted-foreground">Your answer: </span>
                        <span className={ok ? "text-success font-medium" : "text-destructive font-medium"}>
                          {ans !== undefined ? qq.options[ans] : "Skipped"}
                        </span>
                      </div>
                      {!ok && (
                        <div className="text-sm mt-0.5">
                          <span className="text-muted-foreground">Correct: </span>
                          <span className="text-success font-medium">{qq.options[qq.correctIndex]}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="label-caption text-muted-foreground">Question {current + 1} of {total}</div>
          <h1 className="text-xl font-bold mt-1">{quiz.title}</h1>
        </div>
        <div className={cn("flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/60 font-mono font-semibold", timerColor)}>
          <Clock className="size-4" /> {mm}:{ss}
        </div>
      </div>
      <Progress value={((current + 1) / total) * 100} className="h-1.5 mb-6" />

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
        >
          <Card className="p-6 md:p-8 card-shadow">
            <h2 className="text-lg md:text-xl font-semibold">{q.text}</h2>
            <div className="mt-6 space-y-3">
              {q.options.map((opt, i) => {
                const selected = answers[q.id] === i;
                return (
                  <button
                    key={i}
                    onClick={() => setAnswers({ ...answers, [q.id]: i })}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3",
                      selected ? "border-primary bg-primary/5" : "border-border hover:border-primary/40 hover:bg-muted/30",
                    )}
                  >
                    <div className={cn(
                      "size-8 rounded-lg grid place-items-center font-semibold text-sm shrink-0",
                      selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                    )}>
                      {String.fromCharCode(65 + i)}
                    </div>
                    <span className="flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between mt-6 gap-3">
        <Button variant="outline" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
          <ArrowLeft className="size-4" /> Previous
        </Button>
        <div className="flex gap-1.5">
          {quiz.questions.map((qq, i) => (
            <button key={qq.id} onClick={() => setCurrent(i)}
              className={cn(
                "size-8 rounded-lg text-xs font-semibold transition-all",
                i === current ? "bg-primary text-primary-foreground" :
                  answers[qq.id] !== undefined ? "bg-success/20 text-success" : "bg-muted text-muted-foreground",
              )}>
              {i + 1}
            </button>
          ))}
        </div>
        {current < total - 1 ? (
          <Button onClick={() => setCurrent((c) => c + 1)}>Next <ArrowRight className="size-4" /></Button>
        ) : (
          <Button onClick={() => setPhase("results")}>Submit</Button>
        )}
      </div>
    </div>
  );
}
