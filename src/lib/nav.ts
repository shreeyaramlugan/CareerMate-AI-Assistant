import { LayoutDashboard, Mail, FileText, ListChecks, Search, MessageSquare, FileUser, Settings } from "lucide-react";
export const NAV = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard, desc: "" },
  { title: "Smart Email Generator", url: "/email", icon: Mail, desc: "From recruiter introductions to confident workplace emails." },
  { title: "Meeting Notes Summarizer", url: "/meetings", icon: FileText, desc: "Find the essentials in meeting, interview and networking notes." },
  { title: "AI Task & Career Planner", url: "/tasks", icon: ListChecks, desc: "Make room for your work, applications and next big step." },
  { title: "AI Research Assistant", url: "/research", icon: Search, desc: "Explore companies, industries and the skills a role needs." },
  { title: "AI Workplace & Career Chatbot", url: "/chat", icon: MessageSquare, desc: "Talk through career decisions, interview questions and work." },
  { title: "AI Career Document Assistant", url: "/documents", icon: FileUser, desc: "Present your real experience in a resume or cover letter." },
  { title: "Settings", url: "/settings", icon: Settings, desc: "" },
] as const;
