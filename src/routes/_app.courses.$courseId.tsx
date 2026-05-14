import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, FileText, ClipboardList, Megaphone, Download, Play, Clock } from "lucide-react";
import { courses, lectures, assignments, quizzes, announcements } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/_app/courses/$courseId")({ component: CourseDetail });

function CourseDetail() {
  const { courseId } = Route.useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id === courseId);
  if (!course) return <div>Course not found</div>;

  const cLectures = lectures.filter((l) => l.courseId === courseId);
  const cAssign = assignments.filter((a) => a.courseId === courseId);
  const cQuizzes = quizzes.filter((q) => q.courseId === courseId);
  const cAnn = announcements.filter((a) => a.courseId === courseId);

  return (
    <div>
      <Link to="/courses" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="size-4" /> Back to courses
      </Link>

      <div className={`rounded-2xl p-6 md:p-8 bg-gradient-to-br ${course.color} text-white card-shadow relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative">
          <Badge className="bg-white/90 text-foreground hover:bg-white">{course.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mt-3">{course.title}</h1>
          <p className="opacity-90 mt-2 max-w-2xl">{course.description}</p>
          <div className="flex gap-6 mt-4 text-sm">
            <div><span className="opacity-80">Instructor:</span> <span className="font-semibold">{course.teacherName}</span></div>
            <div><span className="opacity-80">Students:</span> <span className="font-semibold">{course.studentIds.length}</span></div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="mt-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="lectures">Lectures</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4">
          <Card className="p-6 card-shadow">
            <h3 className="font-bold">About this course</h3>
            <p className="text-muted-foreground mt-2">{course.description}</p>
            <h3 className="font-bold mt-6">Learning outcomes</h3>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-muted-foreground">
              <li>Understand foundational concepts and terminology</li>
              <li>Apply techniques to real problems</li>
              <li>Analyze and critique solutions</li>
              <li>Communicate findings clearly</li>
            </ul>
            <h3 className="font-bold mt-6">Syllabus</h3>
            <Accordion type="single" collapsible className="mt-2">
              {["Introduction", "Core concepts", "Applications", "Assessment"].map((s, i) => (
                <AccordionItem key={s} value={s}>
                  <AccordionTrigger>Module {i + 1}: {s}</AccordionTrigger>
                  <AccordionContent>Detailed content for {s.toLowerCase()} including readings, exercises, and assessments.</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </TabsContent>

        <TabsContent value="lectures" className="mt-4 space-y-3">
          {cLectures.map((l) => (
            <Card key={l.id} className="p-4 card-shadow flex items-center gap-4 hover:card-shadow-hover transition-all">
              <div className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center">
                <Play className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold">{l.title}</div>
                <div className="text-xs text-muted-foreground flex gap-3 mt-0.5">
                  <span>{l.type}</span><span>•</span><span>{l.duration}</span><span>•</span><span>{new Date(l.date).toLocaleDateString()}</span>
                </div>
              </div>
              <Button variant="outline" size="sm">View</Button>
              <Button variant="ghost" size="icon"><Download className="size-4" /></Button>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="assignments" className="mt-4 space-y-3">
          {cAssign.map((a) => (
            <Card key={a.id} className="p-4 card-shadow flex items-center gap-4">
              <div className="size-10 rounded-lg bg-warning/15 text-warning-foreground grid place-items-center">
                <FileText className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold">{a.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-2">
                  <Clock className="size-3" /> Due {new Date(a.deadline).toLocaleDateString()} • {a.marks} marks
                </div>
              </div>
              <Badge variant={a.status === "graded" ? "default" : a.status === "submitted" ? "secondary" : "outline"}>
                {a.status}
              </Badge>
              <Button size="sm">{a.status === "pending" ? "Submit" : "View"}</Button>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="quizzes" className="mt-4 space-y-3">
          {cQuizzes.length === 0 && <div className="text-sm text-muted-foreground">No quizzes yet.</div>}
          {cQuizzes.map((q) => (
            <Card key={q.id} className="p-4 card-shadow flex items-center gap-4">
              <div className="size-10 rounded-lg bg-secondary/10 text-secondary grid place-items-center">
                <ClipboardList className="size-4" />
              </div>
              <div className="flex-1">
                <div className="font-semibold">{q.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{q.questions.length} questions • {q.timeLimitMin} min</div>
              </div>
              <Button size="sm" onClick={() => navigate({ to: "/quiz/$quizId", params: { quizId: q.id } })}>Attempt</Button>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="announcements" className="mt-4 space-y-3">
          {cAnn.map((a) => (
            <Card key={a.id} className="p-5 card-shadow">
              <div className="flex items-start gap-3">
                <div className="size-9 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground grid place-items-center text-xs font-semibold shrink-0">
                  {a.authorName.split(" ").map((s) => s[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{a.title}</span>
                    <Badge variant={a.priority === "urgent" ? "destructive" : "secondary"} className="text-[10px]">{a.priority}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">{a.authorName} • {new Date(a.date).toLocaleDateString()}</div>
                  <p className="text-sm mt-2">{a.body}</p>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
