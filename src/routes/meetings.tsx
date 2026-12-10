import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, Choice } from "@/components/field";
import { ToolPage } from "@/components/tool-page";

export const Route = createFileRoute("/meetings")({
  head: () => ({
    meta: [
      { title: "Meeting Notes Summarizer — CareerMate AI" },
      { name: "description", content: "Turn meeting notes into summaries, decisions and action items." },
      { property: "og:title", content: "Meeting Notes Summarizer — CareerMate AI" },
      { property: "og:description", content: "Turn meeting notes into summaries, decisions and action items." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MeetingsPage,
});

function MeetingsPage() {
  const [kind, setKind] = useState("Workplace meeting");
  const [title, setTitle] = useState("");
  const [attendees, setAttendees] = useState("");
  const [notes, setNotes] = useState("");
  return (
    <ToolPage tool="meeting" icon={<FileText />} title="Meeting Notes Summarizer" desc="Summarise workplace, interview and networking conversations." cta="Summarize meeting"
      buildPrompt={() => notes.trim() ? `Notes type: ${kind}\nMeeting: ${title || "Untitled"}\nAttendees: ${attendees || "Not listed"}\n\nNotes / transcript:\n${notes}` : null}
      form={<>
        <Field label="Notes type" id="kind"><Choice id="kind" value={kind} onChange={setKind} options={["Workplace meeting", "Interview", "Networking conversation"]} /></Field>
        <Field label="Meeting title" id="title"><Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Weekly product sync" /></Field>
        <Field label="Attendees" id="attendees"><Input id="attendees" value={attendees} onChange={(e) => setAttendees(e.target.value)} placeholder="e.g. Alex, Priya, Jordan" /></Field>
        <Field label="Notes or transcript *" id="notes"><Textarea id="notes" rows={12} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Paste your meeting notes or transcript here…" /></Field>
      </>} />
  );
}
