import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, FileText, ClipboardList, Megaphone, Users, GraduationCap, Activity, BarChart3, ArrowRight, Calendar, Inbox } from "lucide-react";
import { useAuth } from "@/lib/store";
import { courses, assignments, quizzes, announcements, users } from "@/lib/mock-data";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, BarChart, Bar, CartesianGrid } from "recharts";

export const Route = createFileRoute("/_app/dashboard")({ component: Dashboard });

function StatCard({ icon: Icon, label, value, tone, delay }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string; value: string | number; tone: string; delay: number;
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.3 }}>
      <Card className="p-5 card-shadow hover:card-shadow-hover transition-all hover:-translate-y-0.5 border-border/60">
        <div className="flex items-center justify-between">
          <div className={`size-10 rounded-xl grid place-items-center ${tone}`}>
            <Icon className="size-5" />
          </div>
        </div>
        <div className="mt-4">
          <div className="label-caption text-muted-foreground">{label}</div>
          <div className="text-3xl font-bold mt-1">{value}</div>
        </div>
      </Card>
    </motion.div>
  );
}

function Dashboard() {
  const user = useAuth((s) => s.user)!;
  const greet = ["Good morning", "Good afternoon", "Good evening"][Math.min(2, Math.floor(new Date().getHours() / 8))];
  const today = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl p-6 md:p-8 bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground card-shadow relative overflow-hidden">
        <div className="absolute -right-10 -top-10 size-48 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -left-5 bottom-0 size-32 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <div className="label-caption opacity-80">{today}</div>
          <h1 className="text-2xl md:text-3xl font-bold mt-1">{greet}, {user.name.split(" ")[0]} 👋</h1>
          <p className="opacity-90 mt-1 text-sm md:text-base">
            {user.role === "student" && "Here's what's happening in your courses today."}
            {user.role === "teacher" && "Your students are waiting — let's get to work."}
            {user.role === "admin" && "All systems nominal. Here's your platform at a glance."}
          </p>
        </div>
      </div>

      {user.role === "student" && <StudentDash />}
      {user.role === "teacher" && <TeacherDash />}
      {user.role === "admin" && <AdminDash />}
    </div>
  );
}

function StudentDash() {
  const user = useAuth((s) => s.user)!;
  const myCourses = courses.filter((c) => c.studentIds.includes(user.id) || true).slice(0, 3);
  const pendingAssign = assignments.filter((a) => a.status === "pending");

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard delay={0.05} icon={BookOpen} label="Enrolled Courses" value={myCourses.length} tone="bg-primary/10 text-primary" />
        <StatCard delay={0.1} icon={FileText} label="Pending Assignments" value={pendingAssign.length} tone="bg-warning/15 text-warning-foreground" />
        <StatCard delay={0.15} icon={ClipboardList} label="Upcoming Quizzes" value={quizzes.length} tone="bg-secondary/10 text-secondary" />
        <StatCard delay={0.2} icon={Megaphone} label="Announcements" value={announcements.length} tone="bg-success/10 text-success" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold">Continue learning</h2>
            <Link to="/courses" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {myCourses.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        </div>
        <div className="space-y-6">
          <Card className="p-5 card-shadow">
            <h3 className="font-bold flex items-center gap-2"><Calendar className="size-4 text-primary" /> Upcoming deadlines</h3>
            <div className="mt-4 space-y-3">
              {pendingAssign.slice(0, 4).map((a) => (
                <div key={a.id} className="flex gap-3">
                  <div className="size-9 rounded-lg bg-warning/15 grid place-items-center shrink-0">
                    <FileText className="size-4 text-warning-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{a.title}</div>
                    <div className="text-xs text-muted-foreground">Due {new Date(a.deadline).toLocaleDateString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5 card-shadow">
            <h3 className="font-bold flex items-center gap-2"><Megaphone className="size-4 text-secondary" /> Latest announcements</h3>
            <div className="mt-4 space-y-3">
              {announcements.slice(0, 3).map((a) => (
                <div key={a.id} className="border-l-2 border-primary/40 pl-3">
                  <div className="text-sm font-medium">{a.title}</div>
                  <div className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{a.body}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

function CourseCard({ course }: { course: typeof courses[number] }) {
  return (
    <Link to="/courses/$courseId" params={{ courseId: course.id }}>
      <Card className="overflow-hidden card-shadow hover:card-shadow-hover transition-all hover:-translate-y-0.5 group">
        <div className={`h-28 bg-gradient-to-br ${course.color} relative`}>
          <div className="absolute inset-0 bg-black/10" />
          <Badge className="absolute top-3 left-3 bg-white/90 text-foreground hover:bg-white">{course.category}</Badge>
        </div>
        <div className="p-4">
          <h3 className="font-semibold leading-tight group-hover:text-primary transition-colors">{course.title}</h3>
          <p className="text-xs text-muted-foreground mt-1">{course.teacherName}</p>
          <div className="mt-3 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-1.5" />
          </div>
        </div>
      </Card>
    </Link>
  );
}

function TeacherDash() {
  const myCourses = courses;
  const totalStudents = new Set(myCourses.flatMap((c) => c.studentIds)).size;
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard delay={0.05} icon={BookOpen} label="Total Courses" value={myCourses.length} tone="bg-primary/10 text-primary" />
        <StatCard delay={0.1} icon={Users} label="Total Students" value={totalStudents} tone="bg-secondary/10 text-secondary" />
        <StatCard delay={0.15} icon={Inbox} label="Pending Grading" value={6} tone="bg-warning/15 text-warning-foreground" />
        <StatCard delay={0.2} icon={ClipboardList} label="Active Quizzes" value={quizzes.length} tone="bg-success/10 text-success" />
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-bold">Your courses</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {myCourses.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        </div>
        <Card className="p-5 card-shadow">
          <h3 className="font-bold">Recent submissions</h3>
          <div className="mt-4 space-y-3">
            {[
              { s: "Ava Chen", a: "Sorting benchmark", t: "2h ago" },
              { s: "Noah Patel", a: "Graph traversal", t: "5h ago" },
              { s: "Ava Chen", a: "Matrix transformations", t: "1d ago" },
            ].map((row, i) => (
              <div key={i} className="flex justify-between items-start text-sm">
                <div>
                  <div className="font-medium">{row.s}</div>
                  <div className="text-xs text-muted-foreground">{row.a}</div>
                </div>
                <span className="text-xs text-muted-foreground">{row.t}</span>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4" asChild>
            <Link to="/assignments">Review all <ArrowRight className="size-4" /></Link>
          </Button>
        </Card>
      </div>
    </>
  );
}

function AdminDash() {
  const regData = Array.from({ length: 14 }).map((_, i) => ({
    day: i + 1, users: 8 + Math.round(Math.sin(i / 2) * 5 + Math.random() * 6),
  }));
  const catData = [
    { cat: "Programming", count: 42 },
    { cat: "Math", count: 28 },
    { cat: "Science", count: 19 },
    { cat: "Arts", count: 24 },
    { cat: "Language", count: 15 },
  ];
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard delay={0.05} icon={Users} label="Total Users" value={users.length * 12} tone="bg-primary/10 text-primary" />
        <StatCard delay={0.1} icon={BookOpen} label="Total Courses" value={courses.length * 9} tone="bg-secondary/10 text-secondary" />
        <StatCard delay={0.15} icon={GraduationCap} label="Active Students" value={48} tone="bg-success/10 text-success" />
        <StatCard delay={0.2} icon={Activity} label="System Health" value="98%" tone="bg-success/10 text-success" />
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-5 card-shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold flex items-center gap-2"><BarChart3 className="size-4 text-primary" /> Registrations (last 14 days)</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={regData}>
                <defs>
                  <linearGradient id="ln" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="oklch(0.54 0.22 280)" />
                    <stop offset="100%" stopColor="oklch(0.58 0.24 295)" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 255)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Line type="monotone" dataKey="users" stroke="url(#ln)" strokeWidth={3} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5 card-shadow">
          <h3 className="font-bold">Recent activity</h3>
          <div className="mt-4 space-y-3 text-sm">
            {[
              { t: "User registered", who: "ava@student.io", time: "2m" },
              { t: "Quiz submitted", who: "Noah Patel", time: "10m" },
              { t: "Course published", who: "Dr. Maya Rivera", time: "1h" },
              { t: "Assignment graded", who: "Prof. Cole", time: "2h" },
            ].map((a, i) => (
              <div key={i} className="flex justify-between border-b last:border-b-0 pb-2 last:pb-0">
                <div>
                  <div className="font-medium">{a.t}</div>
                  <div className="text-xs text-muted-foreground">{a.who}</div>
                </div>
                <span className="text-xs text-muted-foreground">{a.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card className="p-5 card-shadow">
        <h3 className="font-bold mb-4">Enrollments by category</h3>
        <div className="h-56">
          <ResponsiveContainer>
            <BarChart data={catData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 255)" />
              <XAxis dataKey="cat" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
              <Bar dataKey="count" fill="oklch(0.54 0.22 280)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </>
  );
}
