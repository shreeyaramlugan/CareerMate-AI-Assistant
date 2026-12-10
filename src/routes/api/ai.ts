import { createFileRoute } from "@tanstack/react-router";
import { streamResponse, GatewayError, PaymentRequiredError, RateLimitError } from "@lovable.dev/ai-gateway";
import { z } from "zod";
import { TOOL_PROMPTS } from "@/lib/prompts.server";

const Body = z.object({
  tool: z.enum(["email", "meeting", "tasks", "research", "chat"]),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(60000) }))
    .min(1)
    .max(60),
});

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
        const parsed = Body.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return new Response("Invalid request", { status: 400 });
        const { tool, messages } = parsed.data;
        let stream;
        try {
          stream = await streamResponse({
            model: "openai/gpt-6-astra",
            instructions: TOOL_PROMPTS[tool],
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
