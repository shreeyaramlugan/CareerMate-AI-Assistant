import { z } from "zod";
export const AI_REQUEST = z.object({
  tool: z.enum(["email", "meeting", "tasks", "research", "chat", "resume", "cover"]),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(60000) })).min(1).max(60),
  profile: z.object({ name: z.string().max(200), stage: z.enum(["First-time job seeker", "Experienced professional"]), experience: z.string().max(2000), target_role: z.string().max(200) }).optional(),
});
