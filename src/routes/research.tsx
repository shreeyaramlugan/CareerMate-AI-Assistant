import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, Choice } from "@/components/field";
import { ToolPage } from "@/components/tool-page";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "AI Research Assistant — CareerMate AI" },
      { name: "description", content: "Get structured research briefs on any business topic." },
      { property: "og:title", content: "AI Research Assistant — CareerMate AI" },
      { property: "og:description", content: "Get structured research briefs on any business topic." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  const [kind, setKind] = useState("Company research");
  const [topic, setTopic] = useState("");
  const [context, setContext] = useState("");
  const [depth, setDepth] = useState("Standard");
  return (
    <ToolPage tool="research" icon={<Search />} title="AI Research Assistant" desc="Explore companies, industries, articles and job descriptions." cta="Research topic"
      buildPrompt={() => topic.trim() ? `Research task: ${kind}\nTopic: ${topic}\nContext / goal: ${context || "General overview"}\nDepth: ${depth}` : null}
      form={<>
        <Field label="Research type" id="kind"><Choice id="kind" value={kind} onChange={setKind} options={["Company research", "Industry research", "Article summary", "Job description analysis", "Simplify a topic"]} /></Field>
        <Field label="Topic or question *" id="topic"><Input id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Impact of 4-day work weeks on productivity" /></Field>
        <Field label="Source text, job description and goal" id="context"><Textarea id="context" rows={6} value={context} onChange={(e) => setContext(e.target.value)} placeholder="e.g. Preparing a recommendation for our HR leadership team" /></Field>
        <Field label="Depth" id="depth"><Choice id="depth" value={depth} onChange={setDepth} options={["Quick overview", "Standard", "In-depth"]} /></Field>
      </>} />
  );
}
