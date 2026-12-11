import type { CareerProfile } from "./career";
import { supabase } from "@/integrations/supabase/client";
export type Tool = "email" | "meeting" | "tasks" | "research" | "chat" | "resume" | "cover";
export type Msg = { role: "user" | "assistant"; content: string };

export async function streamAI(tool: Tool, messages: Msg[], onText: (full: string) => void, profile?: CareerProfile) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error("Please sign in to use the AI tools.");
  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ tool, messages, profile }),
  });
  if (!res.ok || !res.body) throw new Error((await res.text()) || "Request failed");
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let full = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    full += dec.decode(value, { stream: true });
    onText(full);
  }
  full += dec.decode();
  if (full.includes("⚠️")) throw new Error(full.split("⚠️").at(-1)?.trim() || "Unable to complete the request");
  if (!full.trim()) throw new Error("The AI returned no text. Please try again.");
  onText(full);
  return full;
}
