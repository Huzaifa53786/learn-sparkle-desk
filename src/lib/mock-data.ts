export type Role = "student" | "teacher" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  bio?: string;
}

export interface Course {
  id: string;
  title: string;
  category: string;
  teacherId: string;
  teacherName: string;
  description: string;
  studentIds: string[];
  progress: number; // for current student
  color: string;
}

export interface Lecture {
  id: string;
  courseId: string;
  title: string;
  date: string;
  duration: string;
  type: "PDF" | "Video" | "PPT";
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  deadline: string;
  marks: number;
  status: "pending" | "submitted" | "graded";
  grade?: number;
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  timeLimitMin: number;
  questions: QuizQuestion[];
}

export interface Announcement {
  id: string;
  courseId: string;
  title: string;
  body: string;
  date: string;
  priority: "info" | "general" | "urgent";
  authorName: string;
}

export const users: User[] = [
  { id: "s1", name: "Ava Chen", email: "ava@student.io", role: "student" },
  { id: "s2", name: "Noah Patel", email: "noah@student.io", role: "student" },
  { id: "t1", name: "Dr. Maya Rivera", email: "maya@teacher.io", role: "teacher" },
  { id: "t2", name: "Prof. James Cole", email: "james@teacher.io", role: "teacher" },
  { id: "a1", name: "Admin Root", email: "admin@lms.io", role: "admin" },
];

export const courses: Course[] = [
  {
    id: "c1",
    title: "Intro to Algorithms",
    category: "Programming",
    teacherId: "t1",
    teacherName: "Dr. Maya Rivera",
    description: "Foundational algorithms — sorting, searching, graphs, complexity analysis.",
    studentIds: ["s1", "s2"],
    progress: 62,
    color: "from-indigo-600 to-violet-600",
  },
  {
    id: "c2",
    title: "Linear Algebra",
    category: "Math",
    teacherId: "t2",
    teacherName: "Prof. James Cole",
    description: "Vectors, matrices, transformations, eigenvalues and applications.",
    studentIds: ["s1"],
    progress: 28,
    color: "from-slate-700 to-indigo-700",
  },
  {
    id: "c3",
    title: "Modern Web Design",
    category: "Arts",
    teacherId: "t1",
    teacherName: "Dr. Maya Rivera",
    description: "Design systems, typography, motion, and responsive layouts.",
    studentIds: ["s1", "s2"],
    progress: 84,
    color: "from-blue-700 to-indigo-600",
  },
];

export const lectures: Lecture[] = [
  { id: "l1", courseId: "c1", title: "Big-O Notation", date: "2026-04-12", duration: "42 min", type: "Video" },
  { id: "l2", courseId: "c1", title: "Merge Sort Walkthrough", date: "2026-04-19", duration: "38 min", type: "PDF" },
  { id: "l3", courseId: "c2", title: "Vector Spaces", date: "2026-04-10", duration: "55 min", type: "PPT" },
  { id: "l4", courseId: "c3", title: "Type Systems in UI", date: "2026-05-01", duration: "29 min", type: "Video" },
  { id: "l5", courseId: "c3", title: "Color & Contrast", date: "2026-05-08", duration: "33 min", type: "PDF" },
];

export const assignments: Assignment[] = [
  { id: "a1", courseId: "c1", title: "Sorting benchmark report", description: "Compare 3 sorting algorithms on real data.", deadline: "2026-05-20", marks: 100, status: "pending" },
  { id: "a2", courseId: "c2", title: "Matrix transformations", description: "Apply transformations to a 3D mesh.", deadline: "2026-05-18", marks: 50, status: "submitted" },
  { id: "a3", courseId: "c3", title: "Design system audit", description: "Audit a real product's design tokens.", deadline: "2026-05-15", marks: 80, status: "graded", grade: 72 },
  { id: "a4", courseId: "c1", title: "Graph traversal exercise", description: "Implement BFS and DFS.", deadline: "2026-05-25", marks: 60, status: "pending" },
];

export const quizzes: Quiz[] = [
  {
    id: "q1",
    courseId: "c1",
    title: "Algorithms Basics",
    timeLimitMin: 10,
    questions: [
      { id: "q1q1", text: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], correctIndex: 1 },
      { id: "q1q2", text: "Which sort is stable by default?", options: ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"], correctIndex: 2 },
      { id: "q1q3", text: "BFS uses which data structure?", options: ["Stack", "Queue", "Heap", "Set"], correctIndex: 1 },
      { id: "q1q4", text: "Which has worst-case O(n^2)?", options: ["Merge Sort", "Heap Sort", "Quick Sort", "Radix Sort"], correctIndex: 2 },
    ],
  },
  {
    id: "q2",
    courseId: "c3",
    title: "Design Foundations",
    timeLimitMin: 5,
    questions: [
      { id: "q2q1", text: "Which is a primary color in print (CMYK)?", options: ["Red", "Green", "Cyan", "Orange"], correctIndex: 2 },
      { id: "q2q2", text: "An 8pt grid means spacing in multiples of?", options: ["4", "6", "8", "10"], correctIndex: 2 },
      { id: "q2q3", text: "Best font for body text?", options: ["Display serif", "Humanist sans", "Monospace", "Script"], correctIndex: 1 },
    ],
  },
];

export const announcements: Announcement[] = [
  { id: "an1", courseId: "c1", title: "Quiz on Friday", body: "We'll have a quick algorithms quiz this Friday — covers chapters 1–3.", date: "2026-05-12", priority: "urgent", authorName: "Dr. Maya Rivera" },
  { id: "an2", courseId: "c3", title: "Office hours moved", body: "This week's office hours move to Wednesday 3pm.", date: "2026-05-11", priority: "general", authorName: "Dr. Maya Rivera" },
  { id: "an3", courseId: "c2", title: "Recommended reading", body: "Skim chapter 4 of the textbook before next lecture.", date: "2026-05-09", priority: "info", authorName: "Prof. James Cole" },
  { id: "an4", courseId: "c1", title: "Assignment 1 graded", body: "Grades for the first assignment have been posted.", date: "2026-05-08", priority: "info", authorName: "Dr. Maya Rivera" },
];
