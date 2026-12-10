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
      { title: "Smart Email Generator — WorkPilot AI" },
      { name: "description", content: "Draft professional emails in any tone with AI." },
      { property: "og:title", content: "Smart Email Generator — WorkPilot AI" },
      { property: "og:description", content: "Draft professional emails in any tone with AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EmailPage,
});

function EmailPage() {
  const [recipient, setRecipient] = useState("");
  const [purpose, setPurpose] = useState("");
  const [points, setPoints] = useState("");
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium");
  return (
    <ToolPage tool="email" icon={<Mail />} title="Smart Email Generator" desc="Draft polished emails in any tone from a quick brief." cta="Generate email"
      buildPrompt={() => purpose.trim() ? `Recipient: ${recipient || "Not specified"}\nPurpose: ${purpose}\nKey points:\n${points || "None"}\nTone: ${tone}\nLength: ${length}` : null}
      form={<>
        <Field label="Recipient" id="recipient"><Input id="recipient" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="e.g. Sarah, Head of Marketing" /></Field>
        <Field label="Purpose *" id="purpose"><Input id="purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="e.g. Follow up on Q3 budget proposal" /></Field>
        <Field label="Key points" id="points"><Textarea id="points" rows={5} value={points} onChange={(e) => setPoints(e.target.value)} placeholder="- Budget approved in principle&#10;- Need final figures by Friday" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Tone" id="tone"><Choice id="tone" value={tone} onChange={setTone} options={["Professional", "Friendly", "Formal", "Persuasive", "Apologetic", "Concise"]} /></Field>
          <Field label="Length" id="length"><Choice id="length" value={length} onChange={setLength} options={["Short", "Medium", "Detailed"]} /></Field>
        </div>
      </>} />
  );
}
