# CareerMate AI – CAPACITI Project Summary

**AI-Powered Career & Workplace Productivity Assistant**  
*Your career journey, made easier.*

**Student:** [Your name]  
**Programme:** CAPACITI – [Cohort / programme]  
**Date:** [Submission date]  
**Application:** [Live URL or preview status]  
**GitHub:** [Repository URL]

## 1. Problem statement

Graduates, job seekers and working professionals spend time on repetitive career and workplace tasks. These include writing professional emails, following up with recruiters, summarising meetings, planning tasks, researching employers and preparing resumes and cover letters.

Although general-purpose AI tools can assist, users need to provide suitable instructions and check the accuracy of the results. In particular, career documents must reflect genuine qualifications and experience rather than AI-generated assumptions.

## 2. Solution overview

CareerMate AI is a responsive web application that brings seven AI-powered tools into one dashboard. It supports graduates and first-time job seekers as well as experienced professionals and career changers.

Users can select a career stage and provide an experience level and target role. Structured prompts use this context to guide relevant responses. Generated content can be reviewed and edited by the user.

### Main features

1. **Smart Email Generator** – creates workplace emails, application messages and recruiter follow-ups.
2. **Meeting Notes Summarizer** – extracts summaries, key points, decisions, action items and deadlines.
3. **AI Task & Career Planner** – prioritises tasks and helps create daily or weekly schedules.
4. **AI Research Assistant** – summarises supplied articles or reports and helps analyse company, industry and job information.
5. **AI Workplace & Career Chatbot** – answers workplace and career-related questions conversationally.
6. **Resume Builder** – creates ATS-conscious resume content from information supplied by the user.
7. **Cover Letter Generator** – drafts letters tailored to a job description and the user's supplied experience.

## 3. Tools and technologies used

- **Lovable:** AI-assisted application development.
- **React and TypeScript:** front-end application.
- **TanStack Router / Start:** application routing and server functionality.
- **Tailwind CSS and shadcn/ui:** styling and interface components.
- **Lovable AI Gateway:** AI response generation.
- **Lovable Cloud / Supabase:** backend services, database and authentication.
- **Zod:** request validation.
- **jsPDF:** PDF document generation.
- **Vitest:** unit testing.

## 4. Sample prompts

**Email Generator:**  
“Write a professional follow-up email to a recruiter after an interview. Use a friendly, respectful tone and do not invent details.”

**Meeting Summarizer:**  
“Summarise these notes into key points, decisions, action items, responsible people and deadlines. Mark missing information clearly.”

**Task Planner:**  
“Prioritise my tasks for the coming week by urgency and importance. Use my available hours and deadlines to create a realistic schedule.”

**Resume Builder:**  
“Create an ATS-conscious resume using only the education, skills and experience I provide. Improve the wording without inventing facts.”

**Cover Letter Generator:**  
“Tailor a professional cover letter to this job description using my actual experience. Do not claim skills or qualifications I have not supplied.”

## 5. Challenges and solutions

During development, application audits identified several issues: missing ATS tips in resume output, missing meeting deadlines, tables displaying as plain text and drafts not persisting after refresh.

I used targeted prompts to update the relevant application files, add the missing output sections, support Markdown tables and save drafts in browser storage. A later audit also identified gaps in authentication and user-specific draft protection. Fixes were implemented, but final live verification of these security changes remains outstanding.

## 6. Responsible AI and impact

CareerMate AI reminds users that AI output may be inaccurate and should be checked. Its career-document prompts instruct the AI not to invent qualifications, employment history, skills or achievements. Users can edit the output and remain responsible for the final content.

The application aims to reduce time spent on repetitive writing, planning and summarising tasks, while giving graduates and experienced professionals a single place to access practical career and workplace assistance. It is an AI support tool, not a replacement for human judgement.

## 7. Demonstration and project links

- **Live application:** [Add URL or preview status]
- **GitHub repository:** [Add URL]
- **Demo recording:** [Add accessible video URL]
- **Detailed documentation:** `README.md`
- **Prompt log:** `PROMPTING.md`

**Reflection:** [Add 2–3 sentences about what you learned, the most important challenge and what you would improve.]
