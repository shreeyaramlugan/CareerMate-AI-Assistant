export const CAREER_STAGES = ["First-time job seeker", "Experienced professional"] as const;
export type CareerProfile = { name: string; stage: string; experience: string; target_role: string };
export const EMPTY_PROFILE: CareerProfile = { name: "", stage: CAREER_STAGES[0], experience: "", target_role: "" };
export function careerContext(profile: CareerProfile) {
  return `CAREER STAGE: ${profile.stage}\nEXPERIENCE LEVEL: ${profile.experience || "Not provided; do not assume"}\nTARGET ROLE: ${profile.target_role || "Not provided"}\nAUDIENCE: As specified by the task; otherwise the user\nTONE: As requested; otherwise clear, supportive and professional\nCONTEXT: Personalise for this career stage without assuming skills or qualifications.\nOUTPUT FORMAT: Follow this tool's specified format.`;
}
