export type Tool = "email" | "meeting" | "tasks" | "research" | "chat";
export type Msg = { role: "user" | "assistant"; content: string };

export async function streamAI(tool: Tool, messages: Msg[], onText: (full: string) => void) {
  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tool, messages }),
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
  return full;
}
