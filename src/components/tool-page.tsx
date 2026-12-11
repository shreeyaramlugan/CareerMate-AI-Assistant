import { useEffect, useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, Download, Eye, Loader2, Pencil, Sparkles, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Disclaimer } from "@/components/disclaimer";
import { useCareer } from "@/components/career-provider";
import { downloadPDF } from "@/lib/document-download";
import { streamAI, type Tool } from "@/lib/ai-client";

export function PageHeader({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant">{icon}</div>
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

export function ToolPage(props: {
  tool: Tool; icon: ReactNode; title: string; desc: string;
  form: ReactNode; buildPrompt: () => string | null; cta: string; pdf?: boolean;
}) {
  const { profile, ready, record, user } = useCareer();
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const storageKey = user ? `careermate-output-${props.tool}-${user.id}` : null;
  const [restored, setRestored] = useState(false);
  useEffect(() => { setRestored(false); setOutput(""); if (!storageKey) return; try { const saved = localStorage.getItem(storageKey); if (saved) setOutput(saved); } catch { /* storage unavailable */ } setRestored(true); }, [storageKey]);
  useEffect(() => { if (!storageKey || !restored || loading) return; try { if (output) localStorage.setItem(storageKey, output); else localStorage.removeItem(storageKey); } catch { /* storage unavailable */ } }, [output, loading, restored, storageKey]);

  async function run() {
    const prompt = props.buildPrompt();
    if (!prompt) { toast.error("Please fill in the required fields."); return; }
    setLoading(true); setEditing(false);
    try {
      await streamAI(props.tool, [{ role: "user", content: prompt }], setOutput, profile);
      record(props.title);
      toast.success("Your draft is ready");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Something went wrong");
    } finally { setLoading(false); }
  }

  async function download() {
    if (props.pdf) { await downloadPDF(output.split(/^##\s*(?:ATS tips|Skills to develop)/m)[0] ?? output, `${props.tool}-careermate.pdf`); toast.success("PDF downloaded"); return; }
    const url = URL.createObjectURL(new Blob([output], { type: "text/markdown" }));
    const a = document.createElement("a"); a.href = url; a.download = `${props.tool}-output.md`; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3"><PageHeader icon={props.icon} title={props.title} desc={props.desc} /><span className="text-xs text-muted-foreground">{profile.stage}</span></div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Input</CardTitle><CardDescription>Tell the assistant what you need.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            {props.form}
            {ready && !user && <p className="text-sm text-muted-foreground"><Link to="/settings" className="underline underline-offset-4">Sign in on the Settings page to use the AI tools</Link></p>}
            <Button onClick={run} disabled={loading || !ready || !user} className="w-full shadow-elegant">
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles />} {loading ? "Generating…" : props.cta}
            </Button>
          </CardContent>
        </Card>
        <Card className="flex flex-col">
          <CardHeader className="flex flex-wrap items-center justify-between gap-2 space-y-0">
            <div className="min-w-0"><CardTitle className="text-base">Output</CardTitle><CardDescription>{editing ? "Editing — changes are kept" : "Editable AI draft"}</CardDescription></div>
            <div className="flex gap-1">
              <Button size="icon" variant="ghost" disabled={!output || loading} onClick={() => setEditing(!editing)} aria-label={editing ? "Preview" : "Edit"} title={editing ? "Preview" : "Edit"}>{editing ? <Eye /> : <Pencil />}</Button>
              <Button size="icon" variant="ghost" disabled={!output} onClick={() => { void navigator.clipboard.writeText(output).then(() => toast.success("Copied")).catch(() => toast.error("Copy failed")); }} aria-label="Copy" title="Copy"><Copy /></Button>
              <Button size="icon" variant="ghost" disabled={!output || loading} onClick={() => void download().catch(() => toast.error("Download failed"))} aria-label={props.pdf ? "Download PDF" : "Download"} title={props.pdf ? "Download PDF" : "Download"}><Download /></Button>
              <Button size="icon" variant="ghost" disabled={!output || loading || !user} onClick={run} aria-label="Regenerate" title="Regenerate"><RotateCcw /></Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1">
            {editing ? (
              <Textarea value={output} onChange={(e) => setOutput(e.target.value)} className="min-h-[420px] font-mono text-sm" aria-label="Edit output" />
            ) : output ? (
              <div className={props.pdf ? "document-preview prose prose-sm max-w-none border border-border bg-card p-6 dark:prose-invert" : "prose prose-sm max-w-none break-words rounded-lg border border-border bg-muted/40 p-4 dark:prose-invert"}><ReactMarkdown remarkPlugins={[remarkGfm]}>{output}</ReactMarkdown></div>
            ) : (
              <div className="flex min-h-[420px] items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
                {loading ? "Thinking…" : "Your result will appear here."}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <Disclaimer />
    </div>
  );
}
