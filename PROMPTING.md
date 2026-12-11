# CareerMate AI – Prompting Log

This file records the main prompts used to build, customise, audit and improve CareerMate AI with Lovable. It demonstrates the iterative prompt-engineering process used during development.

**Project:** CareerMate AI – AI-Powered Career & Workplace Productivity Assistant  
**Development platform:** [Lovable](https://lovable.dev/)  
**Lovable project:** https://lovable.dev/projects/604cc767-716c-46ce-a704-027505cc2977

> **Note:** The prompts below are transcribed from the project development record. Check dates, wording and results against your Lovable chat history before final submission. Prompts 1–6 were sent to the project builder; later prompts were used during auditing and refinement. Where the record does not preserve the full text of a request, it is identified as a summary rather than presented as a verbatim prompt.

---

## Prompt 1 – Initial application build

**Date:** 10 December 2026  
**Where used:** Lovable project builder

```text
Build a modern, responsive web application called AI Workplace Productivity Assistant that helps professionals automate workplace tasks using AI.

The application should include:
- Smart Email Generator
- Meeting Notes Summarizer
- AI Task Planner
- AI Research Assistant
- AI Chatbot Interface

Requirements:
- Modern dashboard UI
- Sidebar navigation
- Responsive design
- Structured AI prompts
- Editable AI outputs
- Responsible AI disclaimer

The design should be clean, modern, and professional, similar to a SaaS platform.
```

**Purpose:** Establish the original workplace productivity assistant and its five core tools.

**Reported result:** Lovable generated a dashboard, collapsible sidebar and initial tool interfaces.

## Prompts 2–5 – Branding and dashboard text edits

**Date:** 10 December 2026  
**Where used:** Lovable visual editor

2. Change the sidebar title from “WorkPilot AI” to **“CareerMate AI – Your Personal Job Hunting Assistant”**.
3. Change the dashboard tagline to **“Helps people manage their job search, write applications and prepare for interviews”**.
4. Change the app and dashboard title from “AI Workplace Productivity Assistant” to **“CareerMate AI”**.
5. Change the dashboard description to **“Perfect for first-time job seekers and experienced professionals”**.

**Purpose:** Adapt the original product identity and dashboard copy to a career-support audience.

## Prompt 6 – Expand the application into CareerMate AI

**Date:** 10 December 2026  
**Where used:** Lovable project builder

```text
Follow-up to the existing project: do not rebuild from scratch. Customise and expand the existing AI Workplace Productivity Assistant into CareerMate AI, keeping its working components, structure and functionality.

PURPOSE
CareerMate AI – AI-Powered Career & Workplace Productivity Assistant.
Tagline: "Your career journey, made easier."
It combines workplace productivity, career development and job applications in one platform for two user groups:
- First-time job seekers: students, graduates, internship and entry-level seekers
- Experienced professionals: job seekers, career changers, people seeking advancement

Add a career stage choice (in onboarding or Settings) and use it to personalise all AI output.

DESIGN
Minimalist, elegant SaaS look with plenty of whitespace and consistent, fully responsive styling.
Colours: warm ivory #E8E5DC and soft cream #F7F6F1 backgrounds, white #FFFFFF cards, sage #A3B18A primary buttons and highlights, deep sage #6B7D5C for hover and active states, charcoal #333A32 text.
Soft rounded cards, subtle shadows and borders, clean typography.
No bright colours, heavy gradients or clutter.

SIDEBAR
(with modern icons) Dashboard, Smart Email Generator, Meeting Notes Summarizer, AI Task & Career Planner, AI Research Assistant, AI Workplace & Career Chatbot, AI Career Document Assistant, Settings.

DASHBOARD
Personalised welcome, career profile, job applications, upcoming interviews, pending tasks, weekly productivity progress, recent activity, and quick-access cards for all tools. Label demo data as sample.

KEEP AND ADAPT THE ORIGINAL FIVE FEATURES
- A. Smart Email Generator: workplace emails, application emails, recruiter messages and interview follow-ups; formal, friendly or persuasive tone; recipient choice (client, manager, colleague, recruiter, hiring manager).
- B. Meeting Notes Summarizer: workplace, interview or networking notes become a summary, key points, decisions, and action items with owners and deadlines.
- C. AI Task & Career Planner: daily and weekly schedules, tasks prioritised by urgency and importance, application deadlines, interview prep and time-management tips.
- D. AI Research Assistant: summarise articles and topics, research companies and industries, analyse job descriptions for key skills, and simplify complex information.
- E. AI Workplace & Career Chatbot: multi-turn chat for workplace, career and interview questions.

ADD: AI CAREER DOCUMENT ASSISTANT (one page, two tabs)
- Resume Builder: form for personal details, education, experience and skills; AI-written summary, improved experience bullets and skill suggestions; graduate-friendly; ATS-friendly; one clean CV template with live edit and preview; download as PDF.
- Cover Letter Generator: job title, company, pasted job description and the user's skills and experience; tone choice; editable output with Copy and Download. Never invent qualifications, employment history, skills or achievements. Use only what the user provides.

AI PROMPTS
Each tool uses a structured prompt covering career stage, experience level, task, audience, tone, context and output format.

RESPONSIBLE AI
Show a visible disclaimer: AI output may be inaccurate; verify information and company details; CVs and cover letters must reflect genuine experience; AI supports, not replaces, human judgement.

UX
Every tool has editable output, Copy and Regenerate, loading indicators, and error and success messages. Every navigation item and button must work. Keep everything in one integrated app.

PRIORITY
First update branding, navigation and the dashboard, then adapt the five tools, then add the Career Document Assistant. Don't remove existing functionality or add unnecessary complexity.
```

**Purpose:** Preserve the original five productivity tools while adding career-specific functionality, career-stage personalisation and a neutral sage-and-ivory design.

**Reported result:** CareerMate AI branding and styling, career-stage personalisation, Resume Builder, Cover Letter Generator, PDF export and profile/sign-in functionality were added.

## Prompt 7 – Application audit

**Date:** 10 December 2026  
**Where used:** Lovable chat, followed by project testing

```text
Audit the existing CareerMate AI app against the requirements below. Do not redesign, rebuild or remove anything; inspect the code first and test where possible.

Rate each item:
- Working and verified
- Implemented but not tested
- Missing or broken

Mark an item as working only if you actually tested it.

1. AI tools (Email Generator, Meeting Notes Summarizer, Task & Career Planner, Research Assistant, Workplace & Career Chatbot, Resume Builder, Cover Letter Generator): real AI responses, structured prompts, editable output, Copy and Regenerate, loading and error states, and chatbot memory of earlier messages.

2. Personalisation: can the user pick graduate/first-time seeker or experienced professional/career changer, and does that choice change the AI output, including resumes and cover letters?

3. Resume and cover letters: all required input fields, editable output, preview, working PDF download, ATS tips, and no invented qualifications or experience.

4. Productivity: planner prioritises by urgency and importance and builds daily and weekly schedules; summarizer extracts decisions, action items and deadlines; research assistant summarises pasted articles and reports.

5. Data and safety: user data persists after a refresh, errors are handled, personal information is protected, and the responsible AI notice is visible.

6. General: responsive on mobile and desktop, working sidebar, all six feature areas reachable, and design consistent with the sage and neutral branding.

Finish with a prioritised list of open issues, and the smallest changes needed to make the app ready for the CAPACITI project assessment. Don't make any changes yet.
```

**Purpose:** Evaluate the application against its intended functionality and identify the smallest necessary fixes.

**Reported findings:** The audit identified missing ATS tips, a missing Deadlines section, Markdown tables rendering as plain text, drafts not persisting after refresh, career-stage labels needing correction and missing sign-in enforcement for AI requests.

## Prompt 8 – Ask for a progress report

**Date:** 10 December 2026  
**Where used:** Lovable chat

```text
credits are used report on what has been tested so far
```

**Purpose:** Request a concise account of what had actually been tested.

## Prompt 9 – Request a low-credit fix prompt

**Date:** 10 December 2026  
**Where used:** Lovable chat

```text
now give me a prompt which can fit into 5 credits to fix things
```

**Purpose:** Consolidate the necessary fixes into a focused, low-cost instruction.

## Prompt 10 – Small functionality fixes

**Date:** 11 December 2026  
**Where used:** Lovable project

```text
Make only these small fixes. Do not redesign, refactor, add features, or run extra testing beyond a build check. Keep all existing styling.

1. src/lib/prompts.server.ts
   - resume prompt: after the CV, add a section "## ATS tips (not part of CV)" with 3-5 short tips. Label suggested skills "## Skills to develop (not part of CV)".
   - meeting prompt: add a "## Deadlines" heading (bullets: item | date; "None stated" if none).

2. src/components/tool-page.tsx
   - Render tables: add remark-gfm to ReactMarkdown.
   - For PDF download, cut the text at the first "## ATS tips" or "## Skills to develop" heading, so neither goes into the PDF.
   - Save each tool's output to localStorage (key per tool) and restore it on load.

3. src/routes/chat.tsx
   - Add remark-gfm. Save messages to localStorage and restore on load.
   - On error, remove the empty assistant message.

4. src/lib/career.ts and src/lib/ai-schema.ts
   - Rename stages to "Graduate / first-time job seeker" and "Experienced professional / career changer". Keep accepting the old values so saved profiles still load.
```

**Purpose:** Address audit findings without changing the overall design or introducing additional features.

**Reported result:** Lovable reported that the four requested fixes were made and the build check passed.

## Prompt 11 – Re-audit

**Date:** 11 December 2026  
**Where used:** Lovable project

```text
Now run audit again
```

**Purpose:** Check whether the earlier fixes were reflected in the application.

**Reported result:** The re-audit confirmed the Deadlines section, table rendering, ATS tips exclusion from PDFs, saved drafts, chatbot memory and mobile layout. It still identified missing sign-in enforcement and the risk of saved drafts being visible to another person using the same browser.

## Prompt 12 – Request security fix instructions

**Date:** 11 December 2026  
**Where used:** Lovable chat

```text
Write fix 1,2 prompt
```

**Purpose:** Request a focused prompt addressing the two remaining security and privacy issues.

## Prompt 13 – Authentication and saved-draft protections

**Date:** 11 December 2026  
**Where used:** Lovable project

```text
Make only these two fixes. No redesign, no refactor, no other changes. Keep all styling. Only run a build check; skip a full test run.

1. Protect the AI service (src/routes/api/ai.ts, src/lib/ai-client.ts)
   - In ai-client.ts, get the current session from the supabase client and send "Authorization: Bearer <access_token>" with the /api/ai request. If there is no session, throw "Please sign in to use the AI tools."
   - In api/ai.ts, read the Bearer token, verify it with supabase.auth.getClaims (as in src/integrations/supabase/auth-middleware.ts), and return 401 "Please sign in to use the AI tools." if it is missing or invalid.
   - In tool-page.tsx and chat.tsx, when the user is signed out, show a short note above the Generate/Send button: "Sign in on the Settings page to use the AI tools", linking to /settings, and disable the button.

2. Protect saved drafts (tool-page.tsx, chat.tsx, settings.tsx, career-provider.tsx)
   - Save and restore localStorage drafts and chat history only when a user is signed in. Add the user id to the storage keys (e.g. careermate-output-<tool>-<userId>).
   - On sign out, remove all localStorage keys that start with "careermate-".
   - In Settings, add a "Clear my saved drafts" button that removes those keys and shows a toast.
```

**Purpose:** Add authentication checks to AI requests and make browser-stored drafts user-specific.

**Reported result:** Lovable reported that the changes were implemented. A build check was requested, but the new security behaviour had not yet been tested live at the time of the documentation update.

## Prompt 14 – Generate project documentation

**Date:** 11 December 2026  
**Where used:** Lovable chat

```text
Can you access latest version of project and complete project documentation or at least produce here and I will manually edit

add all prompts i used into this documentation
```

**Purpose:** Generate project documentation and include the prompt history.

---

## What this process demonstrates

The prompt history shows an iterative development approach:

1. Start with a clear project brief and core features.
2. Refine the product identity and target audience.
3. Expand the original application while preserving working functionality.
4. Audit the result against explicit requirements.
5. Use targeted prompts to fix specific issues.
6. Re-audit and distinguish tested functionality from changes that still need verification.

A useful lesson from this process is that prompts are more effective when they specify the intended result, relevant files, constraints and testing expectations. Asking the builder to report what is verified rather than assume that every feature works also supports more responsible development.

## Final verification note

Before submission, compare this log with the actual Lovable conversation history. Add any missing prompts, correct dates if necessary, and make sure reported results are described as reported or verified accurately. The final authentication and user-specific storage changes should be live-tested before claiming that those protections are fully verified.
