import { z } from "zod";
import { CAREER_STAGES, LEGACY_STAGES, normalizeStage } from "@/lib/career";
const STAGE = z.enum([...CAREER_STAGES, ...(Object.keys(LEGACY_STAGES) as [string, ...string[]])]).transform(normalizeStage);
export const AI_REQUEST = z.object({
  tool: z.enum(["email", "meeting", "tasks", "research", "chat", "resume", "cover"]),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(60000) })).min(1).max(60),
  profile: z.object({ name: z.string().max(200), stage: STAGE, experience: z.string().max(2000), target_role: z.string().max(200) }).optional(),
});
