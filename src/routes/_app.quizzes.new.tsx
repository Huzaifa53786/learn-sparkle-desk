import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { Plus, Trash2, GripVertical, Check, ArrowLeft, Save, Clock, ClipboardList } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { courses } from "@/lib/mock-data";
import { useAuth } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/quizzes/new")({ component: QuizBuilderPage });

interface DraftQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
}

const uid = () => Math.random().toString(36).slice(2, 9);

const emptyQuestion = (): DraftQuestion => ({
  id: uid(),
  text: "",
  options: ["", "", "", ""],
  correctIndex: 0,
});

function QuizBuilderPage() {
  const navigate = useNavigate();
  const role = useAuth((s) => s.user?.role);
  const teacherCourses = courses.filter((c) => role === "admin" || c.teacherId === "t1");

  const [title, setTitle] = useState("");
  const [courseId, setCourseId] = useState(teacherCourses[0]?.id ?? "");
  const [timeLimit, setTimeLimit] = useState(10);
  const [questions, setQuestions] = useState<DraftQuestion[]>([
    { ...emptyQuestion(), text: "Sample: What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], correctIndex: 1 },
  ]);

  const update = (id: string, patch: Partial<DraftQuestion>) =>
    setQuestions((qs) => qs.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  const remove = (id: string) => setQuestions((qs) => qs.filter((q) => q.id !== id));

  const valid = title.trim() && courseId && questions.length > 0 &&
    questions.every((q) => q.text.trim() && q.options.every((o) => o.trim()));

  const publish = () => {
    if (!valid) {
      toast.error("Fill every question and option before publishing");
      return;
    }
    toast.success(`Published "${title}" — ${questions.length} questions`);
    setTimeout(() => navigate({ to: "/quizzes" }), 600);
  };

  return (
    <div>
      <PageHeader
        title="Create Quiz"
        subtitle="Build questions, mark correct answers, and reorder by dragging"
        action={
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => navigate({ to: "/quizzes" })}>
              <ArrowLeft className="size-4" /> Cancel
            </Button>
            <Button variant="outline" onClick={() => toast.success("Draft saved")}>
              <Save className="size-4" /> Save draft
            </Button>
            <Button onClick={publish} disabled={!valid}>
              <Check className="size-4" /> Publish
            </Button>
          </div>
        }
      />

      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-5 min-w-0">
          <Card className="p-6 card-shadow">
            <h3 className="font-bold mb-4">Quiz details</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Title</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Algorithms Mid-term" />
              </div>
              <div className="space-y-1.5">
                <Label>Course</Label>
                <Select value={courseId} onValueChange={setCourseId}>
                  <SelectTrigger><SelectValue placeholder="Choose course" /></SelectTrigger>
                  <SelectContent>
                    {teacherCourses.map((c) => (
                      <SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Time limit (minutes)</Label>
                <Input type="number" min={1} max={180} value={timeLimit}
                  onChange={(e) => setTimeLimit(Number(e.target.value) || 1)} />
              </div>
            </div>
          </Card>

          <div className="flex items-center justify-between">
            <h3 className="font-bold">Questions <span className="text-muted-foreground font-normal">({questions.length})</span></h3>
            <Button size="sm" variant="outline" onClick={() => setQuestions((qs) => [...qs, emptyQuestion()])}>
              <Plus className="size-4" /> Add question
            </Button>
          </div>

          <Reorder.Group axis="y" values={questions} onReorder={setQuestions} className="space-y-4">
            <AnimatePresence initial={false}>
              {questions.map((q, idx) => (
                <Reorder.Item
                  key={q.id}
                  value={q}
                  className="list-none"
                  whileDrag={{ scale: 1.01, boxShadow: "0 16px 40px -12px rgb(79 70 229 / 0.25)" }}
                >
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className="p-5 card-shadow">
                      <div className="flex items-start gap-3">
                        <button
                          aria-label="Drag to reorder"
                          className="mt-1.5 size-8 grid place-items-center rounded-md text-muted-foreground hover:bg-muted cursor-grab active:cursor-grabbing"
                        >
                          <GripVertical className="size-4" />
                        </button>
                        <div className="flex-1 min-w-0 space-y-3">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-[10px]">Q{idx + 1}</Badge>
                            <span className="text-xs text-muted-foreground">10 marks · single choice</span>
                          </div>
                          <Input
                            value={q.text}
                            onChange={(e) => update(q.id, { text: e.target.value })}
                            placeholder="Write the question…"
                            className="font-medium"
                          />
                          <div className="grid sm:grid-cols-2 gap-2">
                            {q.options.map((opt, i) => {
                              const correct = q.correctIndex === i;
                              return (
                                <div
                                  key={i}
                                  className={cn(
                                    "group flex items-center gap-2 rounded-lg border px-3 py-2 transition-colors",
                                    correct ? "border-success bg-success/5" : "hover:border-primary/40",
                                  )}
                                >
                                  <button
                                    type="button"
                                    onClick={() => update(q.id, { correctIndex: i })}
                                    aria-label={`Mark option ${i + 1} as correct`}
                                    className={cn(
                                      "size-5 rounded-full border-2 grid place-items-center shrink-0 transition-colors",
                                      correct ? "border-success bg-success text-success-foreground" : "border-muted-foreground/30 group-hover:border-primary",
                                    )}
                                  >
                                    {correct && <Check className="size-3" />}
                                  </button>
                                  <input
                                    value={opt}
                                    onChange={(e) => {
                                      const next = [...q.options];
                                      next[i] = e.target.value;
                                      update(q.id, { options: next });
                                    }}
                                    placeholder={`Option ${String.fromCharCode(65 + i)}`}
                                    className="bg-transparent outline-none text-sm flex-1 min-w-0"
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        <Button
                          variant="ghost" size="icon"
                          onClick={() => remove(q.id)}
                          disabled={questions.length === 1}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                </Reorder.Item>
              ))}
            </AnimatePresence>
          </Reorder.Group>

          <Button variant="outline" className="w-full border-dashed h-12"
            onClick={() => setQuestions((qs) => [...qs, emptyQuestion()])}>
            <Plus className="size-4" /> Add question
          </Button>
        </div>

        <aside className="space-y-4">
          <Card className="p-5 card-shadow sticky top-20">
            <h4 className="font-bold text-sm flex items-center gap-2">
              <ClipboardList className="size-4 text-primary" /> Preview
            </h4>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Title</span><span className="font-medium truncate ml-2">{title || "Untitled quiz"}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Course</span><span className="font-medium">{courses.find((c) => c.id === courseId)?.title ?? "—"}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground flex items-center gap-1"><Clock className="size-3" /> Duration</span><span className="font-medium">{timeLimit} min</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Questions</span><span className="font-medium">{questions.length}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Total marks</span><span className="font-medium">{questions.length * 10}</span></div>
            </div>
            <div className="mt-4 p-3 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/10 text-xs text-muted-foreground">
              Drag the <GripVertical className="inline size-3 -mt-0.5" /> handle to reorder. Click the circle to mark the correct answer.
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
