import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, Choice } from "@/components/field";
import { ToolPage } from "@/components/tool-page";

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Smart Email Generator — CareerMate AI" },
      { name: "description", content: "Draft professional emails in any tone with AI." },
      { property: "og:title", content: "Smart Email Generator — CareerMate AI" },
      { property: "og:description", content: "Draft professional emails in any tone with AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EmailPage,
});

function EmailPage() {
  const [recipient, setRecipient] = useState("");
  const [audience, setAudience] = useState("Recruiter");
  const [kind, setKind] = useState("Application email");
  const [purpose, setPurpose] = useState("");
  const [points, setPoints] = useState("");
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium");
  return (
    <ToolPage tool="email" icon={<Mail />} title="Smart Email Generator" desc="Workplace emails, applications and follow-ups, in your voice." cta="Generate email"
      buildPrompt={() => purpose.trim() ? `Email type: ${kind}\nAudience: ${audience}\nRecipient: ${recipient || "Not specified"}\nPurpose: ${purpose}\nKey points:\n${points || "None"}\nTone: ${tone}\nLength: ${length}` : null}
      form={<>
        <Field label="Email type" id="kind"><Choice id="kind" value={kind} onChange={setKind} options={["Workplace email", "Application email", "Recruiter message", "Interview follow-up"]} /></Field>
        <Field label="Recipient type" id="audience"><Choice id="audience" value={audience} onChange={setAudience} options={["Client", "Manager", "Colleague", "Recruiter", "Hiring manager"]} /></Field>
        <Field label="Recipient" id="recipient"><Input id="recipient" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="e.g. Recruiter name" /></Field>
        <Field label="Purpose *" id="purpose"><Input id="purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="e.g. Follow up after my interview" /></Field>
        <Field label="Key points" id="points"><Textarea id="points" rows={5} value={points} onChange={(e) => setPoints(e.target.value)} placeholder="- Budget approved in principle&#10;- Need final figures by Friday" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Tone" id="tone"><Choice id="tone" value={tone} onChange={setTone} options={["Professional", "Friendly", "Formal", "Persuasive", "Apologetic", "Concise"]} /></Field>
          <Field label="Length" id="length"><Choice id="length" value={length} onChange={setLength} options={["Short", "Medium", "Detailed"]} /></Field>
        </div>
      </>} />
  );
}
