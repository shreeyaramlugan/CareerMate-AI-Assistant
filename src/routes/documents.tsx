import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileUser } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, Choice } from "@/components/field";
import { ToolPage, PageHeader } from "@/components/tool-page";
export const Route = createFileRoute("/documents")({
  head: () => ({ meta: [{ title: "AI Career Document Assistant — CareerMate AI" }, { name: "description", content: "Build an ATS-friendly resume and tailored cover letter from your genuine experience." }, { property: "og:title", content: "AI Career Document Assistant — CareerMate AI" }, { property: "og:description", content: "Create editable resumes and cover letters with PDF downloads." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: DocumentsPage,
});
function DocumentsPage() {
  return <div><div className="mx-auto max-w-6xl px-4 pt-6 md:px-8 md:pt-8"><PageHeader icon={<FileUser />} title="AI Career Document Assistant" desc="Your experience, thoughtfully presented." /></div><Tabs defaultValue="resume" className="mt-6"><TabsList className="mx-4 max-w-[calc(100%-2rem)] md:mx-8"><TabsTrigger value="resume">Resume Builder</TabsTrigger><TabsTrigger value="cover">Cover Letter</TabsTrigger></TabsList><TabsContent value="resume" forceMount className="data-[state=inactive]:hidden"><ResumeBuilder /></TabsContent><TabsContent value="cover" forceMount className="data-[state=inactive]:hidden"><CoverLetter /></TabsContent></Tabs></div>;
}
function ResumeBuilder() {
  const [name, setName] = useState(""); const [contact, setContact] = useState(""); const [education, setEducation] = useState(""); const [experience, setExperience] = useState(""); const [skills, setSkills] = useState(""); const [role, setRole] = useState("");
  return <ToolPage tool="resume" icon={<FileUser />} title="Resume Builder" desc="An ATS-friendly CV, built from your real experience." cta="Build my resume" pdf
    buildPrompt={() => name.trim() && (education.trim() || experience.trim() || skills.trim()) ? `TASK: Write my resume using ONLY these supplied facts.\nName: ${name}\nContact details: ${contact}\nTarget role: ${role}\nEducation: ${education}\nExperience, projects and volunteering: ${experience}\nSkills: ${skills}\nUse headings: # name, contact, ## Professional Summary, ## Experience, ## Education, ## Skills. Omit sections with no facts. Improve supplied experience bullets without inventing metrics. Suggested skills to develop must be separate from the resume.` : null}
    form={<><Field id="cv-name" label="Full name *"><Input id="cv-name" value={name} onChange={(e) => setName(e.target.value)} /></Field><Field id="cv-contact" label="Contact details"><Input id="cv-contact" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Email, phone, city, portfolio" /></Field><Field id="cv-role" label="Target role"><Input id="cv-role" value={role} onChange={(e) => setRole(e.target.value)} /></Field><Field id="cv-education" label="Education"><Textarea id="cv-education" value={education} onChange={(e) => setEducation(e.target.value)} placeholder="Qualification, institution, dates and relevant coursework" /></Field><Field id="cv-experience" label="Experience, projects or volunteering"><Textarea id="cv-experience" rows={5} value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="Role, organisation, dates and what you actually did" /></Field><Field id="cv-skills" label="Your skills"><Textarea id="cv-skills" value={skills} onChange={(e) => setSkills(e.target.value)} /></Field></>} />;
}
function CoverLetter() {
  const [role, setRole] = useState(""); const [company, setCompany] = useState(""); const [description, setDescription] = useState(""); const [facts, setFacts] = useState(""); const [tone, setTone] = useState("Formal");
  return <ToolPage tool="cover" icon={<FileUser />} title="Cover Letter Generator" desc="A personal introduction for your next opportunity." cta="Generate cover letter" pdf
    buildPrompt={() => role.trim() && company.trim() && description.trim() && facts.trim() ? `TASK: Write a cover letter.\nJob title: ${role}\nCompany: ${company}\nAUDIENCE: Hiring manager\nTONE: ${tone}\nJob description (requirements, NOT facts about me): ${description}\nONLY FACTS ABOUT ME: ${facts}\nMatch only genuine supplied experience. Never claim that I have a skill merely because the job description requests it.` : null}
    form={<><Field id="cl-role" label="Job title *"><Input id="cl-role" value={role} onChange={(e) => setRole(e.target.value)} /></Field><Field id="cl-company" label="Company *"><Input id="cl-company" value={company} onChange={(e) => setCompany(e.target.value)} /></Field><Field id="cl-description" label="Job description *"><Textarea id="cl-description" rows={6} value={description} onChange={(e) => setDescription(e.target.value)} /></Field><Field id="cl-facts" label="Your skills and experience *"><Textarea id="cl-facts" rows={5} value={facts} onChange={(e) => setFacts(e.target.value)} /></Field><Field id="cl-tone" label="Tone"><Choice id="cl-tone" value={tone} onChange={setTone} options={["Formal", "Friendly", "Persuasive"]} /></Field></>} />;
}
