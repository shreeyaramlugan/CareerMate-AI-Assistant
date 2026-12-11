import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { MessageSquare, Send, Loader2, Trash2, Pencil, Check, Copy, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/tool-page";
import { Disclaimer } from "@/components/disclaimer";
import { useCareer } from "@/components/career-provider";
import { streamAI, type Msg } from "@/lib/ai-client";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Workplace & Career Chatbot — CareerMate AI" },
      { name: "description", content: "Chat about workplace challenges, career development and interviews." },
      { property: "og:title", content: "AI Workplace & Career Chatbot — CareerMate AI" },
      { property: "og:description", content: "Chat about workplace challenges, career development and interviews." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatPage,
});

const STARTERS = ["Help me prepare for my first interview", "How can I plan a career change?", "Help me write a polite reminder to a client"];

function ChatPage() {
  const { profile, ready, record, user } = useCareer();
  const chatKey = user ? `careermate-chat-${user.id}` : null;
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages]);
  const [restored, setRestored] = useState(false);
  useEffect(() => { setRestored(false); setMessages([]); if (!chatKey) return; try { const saved = localStorage.getItem(chatKey); if (saved) setMessages(JSON.parse(saved) as Msg[]); } catch { /* ignore bad or unavailable storage */ } setRestored(true); }, [chatKey]);
  useEffect(() => { if (!chatKey || !restored || loading) return; try { localStorage.setItem(chatKey, JSON.stringify(messages.filter((m) => m.content))); } catch { /* storage unavailable */ } }, [messages, loading, restored, chatKey]);

  async function send(text: string, history: Msg[] = messages) {
    const t = text.trim(); if (!t || loading || !ready || !user) return;
    const next: Msg[] = [...history, { role: "user", content: t }];
    setMessages([...next, { role: "assistant", content: "" }]); setInput(""); setLoading(true);
    try {
      await streamAI("chat", next, (full) => setMessages([...next, { role: "assistant", content: full }]), profile);
      record("AI Workplace & Career Chatbot");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Something went wrong"); setInput(t); setMessages(next);
    } finally { setLoading(false); }
  }

  function edit(i: number, content: string) {
    setMessages((m) => m.map((x, j) => (j === i ? { ...x, content } : x)));
  }

  return (
    <div className="mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-4xl flex-col gap-4 p-4 md:p-8">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
        <PageHeader icon={<MessageSquare />} title="AI Workplace & Career Chatbot" desc="A thoughtful partner for work and your next career move." />
        <Button variant="outline" size="sm" disabled={!messages.length || loading} onClick={() => setMessages([])}><Trash2 /> Clear</Button>
      </div>
      <Card className="min-h-[340px] max-h-[65svh] flex-1 overflow-y-auto p-4">
        {!messages.length ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <p className="text-sm text-muted-foreground">Start a conversation or try one of these:</p>
            <div className="flex flex-wrap justify-center gap-2">{STARTERS.map((s) => <Button key={s} variant="secondary" size="sm" className="h-auto whitespace-normal py-2" onClick={() => void send(s)}>{s}</Button>)}</div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div className={m.role === "user" ? "max-w-[85%] rounded-lg rounded-br-sm bg-primary px-4 py-2 text-sm text-primary-foreground" : "group max-w-[85%] rounded-lg rounded-bl-sm bg-muted px-4 py-3"}>
                  {m.role === "user" ? <p className="whitespace-pre-wrap">{m.content}</p> : editIdx === i ? (
                    <div className="space-y-2">
                      <Textarea value={m.content} onChange={(e) => edit(i, e.target.value)} rows={8} className="bg-background text-sm" aria-label="Edit reply" />
                      <Button size="sm" onClick={() => setEditIdx(null)}><Check /> Done</Button>
                    </div>
                  ) : (
                    <>
                      <div className="prose prose-sm max-w-none dark:prose-invert">{m.content ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown> : <Loader2 className="size-4 animate-spin" />}</div>
                      {m.content && !loading && <div className="mt-2 flex gap-1"><Button variant="ghost" size="icon" title="Edit reply" aria-label="Edit reply" onClick={() => setEditIdx(i)}><Pencil /></Button><Button variant="ghost" size="icon" title="Copy reply" aria-label="Copy reply" onClick={() => void navigator.clipboard.writeText(m.content).then(() => toast.success("Copied")).catch(() => toast.error("Copy failed"))}><Copy /></Button>{i === messages.length - 1 && <Button variant="ghost" size="icon" title="Regenerate reply" aria-label="Regenerate reply" onClick={() => { const previous = messages[i - 1]; if (previous?.role === "user") void send(previous.content, messages.slice(0, i - 1)); }}><RotateCcw /></Button>}</div>}
                    </>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
        )}
      </Card>
      {ready && !user && <p className="text-sm text-muted-foreground"><Link to="/settings" className="underline underline-offset-4">Sign in on the Settings page to use the AI tools</Link></p>}
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); void send(input); }}>
        <Textarea value={input} onChange={(e) => setInput(e.target.value)} rows={2} placeholder="Message your assistant…" aria-label="Message" className="resize-none"
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(input); } }} />
        <Button type="submit" size="icon" className="h-auto w-12 bg-gradient-primary" disabled={loading || !ready || !user || !input.trim()} aria-label="Send">{loading ? <Loader2 className="animate-spin" /> : <Send />}</Button>
      </form>
      <Disclaimer />
    </div>
  );
}
