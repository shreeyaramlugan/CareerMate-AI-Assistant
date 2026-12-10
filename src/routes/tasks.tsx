import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ListChecks } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, Choice } from "@/components/field";
import { ToolPage } from "@/components/tool-page";

export const Route = createFileRoute("/tasks")({
  head: () => ({
    meta: [
      { title: "AI Task & Career Planner — CareerMate AI" },
      { name: "description", content: "Prioritise tasks and build a realistic schedule with AI." },
      { property: "og:title", content: "AI Task & Career Planner — CareerMate AI" },
      { property: "og:description", content: "Prioritise tasks and build a realistic schedule with AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TasksPage,
});

function TasksPage() {
  const [tasks, setTasks] = useState("");
  const [time, setTime] = useState("8 hours");
  const [horizon, setHorizon] = useState("Today");
  const [deadlines, setDeadlines] = useState("");
  return (
    <ToolPage tool="tasks" icon={<ListChecks />} title="AI Task & Career Planner" desc="Balance daily work, applications and interview preparation." cta="Build my plan"
      buildPrompt={() => tasks.trim() ? `Planning horizon: ${horizon}\nTime available: ${time}\nDeadlines / constraints: ${deadlines || "None"}\n\nTasks:\n${tasks}` : null}
      form={<>
        <Field label="Tasks and goals *" id="tasks"><Textarea id="tasks" rows={8} value={tasks} onChange={(e) => setTasks(e.target.value)} placeholder="- Submit application by Thursday&#10;- Prepare interview examples&#10;- Finish client proposal" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Plan for" id="horizon"><Choice id="horizon" value={horizon} onChange={setHorizon} options={["Today", "This week", "Next two weeks"]} /></Field>
          <Field label="Time available" id="time"><Input id="time" value={time} onChange={(e) => setTime(e.target.value)} /></Field>
        </div>
        <Field label="Deadlines or constraints" id="deadlines"><Input id="deadlines" value={deadlines} onChange={(e) => setDeadlines(e.target.value)} placeholder="e.g. Proposal due Thursday 5pm" /></Field>
      </>} />
  );
}
