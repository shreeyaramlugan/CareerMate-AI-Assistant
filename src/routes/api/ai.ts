import { createFileRoute } from "@tanstack/react-router";
import { streamResponse, GatewayError, PaymentRequiredError, RateLimitError } from "@lovable.dev/ai-gateway";
import { AI_REQUEST } from "@/lib/ai-schema";
import { careerContext, EMPTY_PROFILE } from "@/lib/career";
import { TOOL_PROMPTS } from "@/lib/prompts.server";
import { createClient } from "@supabase/supabase-js";

const SIGN_IN = "Please sign in to use the AI tools.";
async function verified(request: Request) {
  const header = request.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return false;
  const token = header.slice(7);
  const url = process.env["SUPABASE_URL"], key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!token || token.split(".").length !== 3 || !url || !key) return false;
  const supabase = createClient(url, key, { auth: { storage: undefined, persistSession: false, autoRefreshToken: false } });
  const { data, error } = await supabase.auth.getClaims(token);
  return !error && !!data?.claims?.sub;
}


function friendly(err: unknown) {
  if (err instanceof PaymentRequiredError) return "AI credits are used up. Please add credits to continue.";
  if (err instanceof RateLimitError) return "Too many requests right now. Please wait a moment and try again.";
  if (err instanceof GatewayError) return "The AI service couldn't complete this request. Please try again.";
  return "Something went wrong. Please try again.";
}

export const Route = createFileRoute("/api/ai")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!(await verified(request))) return new Response(SIGN_IN, { status: 401 });
        const parsed = AI_REQUEST.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return new Response("Invalid request", { status: 400 });
        const { tool, messages, profile } = parsed.data;
        let stream;
        try {
          stream = await streamResponse({
            model: "openai/gpt-6-astra",
            instructions: `${TOOL_PROMPTS[tool]}\n${careerContext(profile ?? EMPTY_PROFILE)}`,
            input: messages.map((m) => ({ role: m.role, content: m.content })),
          });
        } catch (err) {
          console.error(err);
          return new Response(friendly(err), { status: 502 });
        }
        const enc = new TextEncoder();
        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            try {
              for await (const ev of stream) {
                if (ev.type === "response.output_text.delta") controller.enqueue(enc.encode(ev.delta));
                if (ev.type === "response.refusal.delta") controller.enqueue(enc.encode(ev.delta));
              }
            } catch (err) {
              console.error(err);
              controller.enqueue(enc.encode(`\n\n⚠️ ${friendly(err)}`));
            }
            controller.close();
          },
        });
        return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
      },
    },
  },
});
