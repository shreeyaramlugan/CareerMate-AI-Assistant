import { LayoutDashboard, Mail, FileText, ListChecks, Search, MessageSquare } from "lucide-react";

export const NAV = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard, desc: "" },
  { title: "Email Generator", url: "/email", icon: Mail, desc: "Draft polished emails in any tone from a quick brief." },
  { title: "Meeting Summarizer", url: "/meetings", icon: FileText, desc: "Turn raw notes into decisions and action items." },
  { title: "Task Planner", url: "/tasks", icon: ListChecks, desc: "Prioritise your workload into a realistic schedule." },
  { title: "Research Assistant", url: "/research", icon: Search, desc: "Get a structured brief on any business topic." },
  { title: "AI Chat", url: "/chat", icon: MessageSquare, desc: "Ask anything about your work, in conversation." },
] as const;
