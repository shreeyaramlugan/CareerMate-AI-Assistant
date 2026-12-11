import { describe, expect, it } from "vitest";
import { AI_REQUEST } from "@/lib/ai-schema";
import { EMPTY_PROFILE } from "@/lib/career";
const request = { tool: "resume", messages: [{ role: "user", content: "Education: BA Design; Skills: Figma" }], profile: EMPTY_PROFILE };
describe("Career personalisation rules", () => {
  it("accepts the first-time job seeker stage", () => { expect(AI_REQUEST.parse(request).profile?.stage).toBe("Graduate / first-time job seeker"); });
  it("accepts the experienced professional stage", () => { expect(AI_REQUEST.parse({ ...request, profile: { ...EMPTY_PROFILE, stage: "Experienced professional" } }).profile?.stage).toBe("Experienced professional / career changer"); });
  it("rejects unsupported career stages", () => { expect(AI_REQUEST.safeParse({ ...request, profile: { ...EMPTY_PROFILE, stage: "Administrator" } }).success).toBe(false); });
  it("preserves supplied resume facts without adding inferred qualifications", () => { const data = AI_REQUEST.parse(request); expect(data.messages[0]?.content).toBe("Education: BA Design; Skills: Figma"); expect(data.profile?.experience).toBe(""); });
  it("accepts cover letter generation alongside original tools", () => { for (const tool of ["email", "meeting", "tasks", "research", "chat", "resume", "cover"]) expect(AI_REQUEST.parse({ ...request, tool }).tool).toBe(tool); });
});
