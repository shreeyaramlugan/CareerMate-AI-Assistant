import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { MessageSquare, Send, Loader2, Trash2, Pencil, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/tool-page";
import { Disclaimer } from "@/components/disclaimer";
import { streamAI, type Msg } from "@/lib/ai-client";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Chat — WorkPilot AI" },
      { name: "description", content: "Chat with your AI workplace assistant." },
      { property: "og:title", content: "AI Chat — WorkPilot AI" },
      { property: "og:description", content: "Chat with your AI workplace assistant." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatPage,
});

const STARTERS = ["Help me write a polite reminder to a client", "How do I run an effective 1:1?", "Summarise the pros and cons of async standups"];

function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages]);

  async function send(text: string) {
    const t = text.trim(); if (!t || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: t }];
    setMessages([...next, { role: "assistant", content: "" }]); setInput(""); setLoading(true);
    try {
      await streamAI("chat", next, (full) => setMessages([...next, { role: "assistant", content: full }]));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Something went wrong"); setMessages(next);
    } finally { setLoading(false); }
  }

  function edit(i: number, content: string) {
    setMessages((m) => m.map((x, j) => (j === i ? { ...x, content } : x)));
  }

  return (
    <div className="mx-auto flex h-[calc(100svh-3.5rem)] max-w-4xl flex-col gap-4 p-4 md:p-8">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
        <PageHeader icon={<MessageSquare />} title="AI Chat" desc="Ask anything about your work, in conversation." />
        <Button variant="outline" size="sm" disabled={!messages.length || loading} onClick={() => setMessages([])}><Trash2 /> Clear</Button>
      </div>
      <Card className="flex-1 overflow-y-auto p-4">
        {!messages.length ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <p className="text-sm text-muted-foreground">Start a conversation or try one of these:</p>
            <div className="flex flex-wrap justify-center gap-2">{STARTERS.map((s) => <Button key={s} variant="secondary" size="sm" onClick={() => void send(s)}>{s}</Button>)}</div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div className={m.role === "user" ? "max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2 text-sm text-primary-foreground" : "group max-w-[85%] rounded-2xl rounded-bl-sm bg-muted px-4 py-3"}>
                  {m.role === "user" ? <p className="whitespace-pre-wrap">{m.content}</p> : editIdx === i ? (
                    <div className="space-y-2">
                      <Textarea value={m.content} onChange={(e) => edit(i, e.target.value)} rows={8} className="bg-background text-sm" aria-label="Edit reply" />
                      <Button size="sm" onClick={() => setEditIdx(null)}><Check /> Done</Button>
                    </div>
                  ) : (
                    <>
                      <div className="prose prose-sm max-w-none dark:prose-invert">{m.content ? <ReactMarkdown>{m.content}</ReactMarkdown> : <Loader2 className="size-4 animate-spin" />}</div>
                      {m.content && !loading && <button className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground" onClick={() => setEditIdx(i)}><Pencil className="size-3" /> Edit</button>}
                    </>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
        )}
      </Card>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); void send(input); }}>
        <Textarea value={input} onChange={(e) => setInput(e.target.value)} rows={2} placeholder="Message your assistant…" aria-label="Message" className="resize-none"
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(input); } }} />
        <Button type="submit" size="icon" className="h-auto w-12 bg-gradient-primary" disabled={loading || !input.trim()} aria-label="Send">{loading ? <Loader2 className="animate-spin" /> : <Send />}</Button>
      </form>
      <Disclaimer />
    </div>
  );
}
