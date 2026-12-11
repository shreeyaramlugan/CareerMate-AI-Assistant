# CareerMate AI – Project Documentation

**AI-Powered Career & Workplace Productivity Assistant**  
*Your career journey, made easier.*

| Project detail | Information |
|---|---|
| Student | Shreeya Ramlugan|
| Programme | CAPACITI – Week 27|
| Submission date | 11/12/2026|
| Live application | https://taskcraft-ai-companion.lovable.app |
| GitHub repository | https://github.com/shreeyaramlugan/CareerMate-AI-Assistant |
| Built with | Lovable, React, TypeScript, TanStack Start, Lovable Cloud and Lovable AI Gateway |

---

## 1. Project overview

CareerMate AI is a responsive web application designed to help graduates, job seekers, career changers and working professionals manage career-related activities and workplace tasks. It brings seven AI-powered tools together in one dashboard: Smart Email Generator, Meeting Notes Summarizer, AI Task & Career Planner, AI Research Assistant, AI Workplace & Career Chatbot, Resume Builder and Cover Letter Generator.

The application uses structured prompts to guide AI responses. Users can edit generated content and are encouraged to check the accuracy of information before using it.

### Problem statement

Job seekers and working professionals spend time on repetitive writing, research and planning tasks. Examples include writing application emails, preparing follow-ups, summarising meetings, organising tasks, researching employers and preparing resumes and cover letters.

General-purpose AI tools can help with these activities, but users still need to provide clear instructions and check whether the output reflects their actual experience. In career applications, invented qualifications or achievements could misrepresent an applicant.

### Solution overview

CareerMate AI brings these activities into one application with dedicated tools and structured prompts. Users can select a career stage and provide information such as their experience level and target role. The application uses this context to guide relevant AI responses. Outputs are editable so users can review and adapt them before use.

### Target users

- **Graduates and first-time job seekers:** students, graduates and people applying for internships or entry-level roles.
- **Experienced professionals and career changers:** people seeking new employment, career progression or a move into another field.

---

## 2. Features

| Feature | Description |
|---|---|
| **Dashboard** | Provides a welcome screen, career-stage summary, quick links to tools, recent activity and application/progress information. Any demonstration figures are sample data, not live application-tracking data. |
| **Smart Email Generator** | Creates workplace emails, application emails, recruiter messages and interview follow-ups. Users can select a recipient, tone and length. |
| **Meeting Notes Summarizer** | Turns workplace meeting, interview or networking notes into an overview, key points, decisions, action items, owners and deadlines. |
| **AI Task & Career Planner** | Helps prioritise tasks by urgency and importance and create daily or weekly schedules based on deadlines and available time. |
| **AI Research Assistant** | Helps summarise pasted articles or reports, research company and industry information supplied by the user, analyse job descriptions and explain complex information in simpler language. |
| **AI Workplace & Career Chatbot** | Provides a conversational interface for workplace, career-development and job-search questions. |
| **AI Career Document Assistant** | Includes a Resume Builder for ATS-conscious CV content and a Cover Letter Generator for tailoring letters to a role and job description. |

### Shared application functionality

The AI tools are designed to provide structured responses, editable output, loading and error states, and options such as copying or regenerating content where implemented. Resume and cover-letter documents can be previewed and exported as PDFs.

The dashboard and Settings page provide access to the tools and career-profile options. The application is designed to work on desktop and mobile screen sizes.

---

## 3. Personalisation

Users can select a career stage in Settings:

- Graduate / first-time job seeker
- Experienced professional / career changer

They can also provide an experience level and target role. This context is used to guide AI requests. For example, a graduate's resume can draw attention to supplied education, projects, coursework and volunteering, while an experienced professional's resume can focus on supplied employment history and achievements.

Career stage must not be treated as evidence of a qualification or skill. The AI should use information provided by the user and identify missing details rather than inventing them.

---

## 4. Tools and technical architecture

The project was built using Lovable and the following technologies, as reflected in the project implementation:

| Area | Technology |
|---|---|
| Development platform | Lovable |
| Front end | React and TypeScript |
| Application framework | TanStack Router / Start |
| Styling and components | Tailwind CSS and shadcn/ui |
| AI integration | Lovable AI Gateway |
| Backend and database services | Lovable Cloud / Supabase |
| Authentication | Google and Lovable sign-in options |
| Request validation | Zod |
| PDF generation | jsPDF |
| Markdown and table rendering | react-markdown and remark-gfm |
| Tests | Vitest |

### AI request workflow

The intended request flow is:

1. A user completes a tool form or enters a chatbot message.
2. The browser sends the tool identifier, conversation content and relevant career context to the AI server route.
3. The server validates the request and, where enabled, checks the user's authentication.
4. The server combines the relevant tool instructions with the user's supplied context.
5. The AI service generates a response.
6. The response is displayed for the user to review and edit.

The application includes server-side prompt definitions and request validation. Authentication and user-specific draft protections were added during later development; these should be considered implemented but not fully verified until the corresponding live tests have been completed.

### Key project files

| File | Purpose |
|---|---|
| `src/lib/prompts.server.ts` | Server-side structured prompts for the AI tools |
| `src/routes/api/ai.ts` | AI request route and server-side handling |
| `src/lib/ai-client.ts` | Browser-side AI request handling |
| `src/components/tool-page.tsx` | Shared AI tool page and output interface |
| `src/routes/chat.tsx` | Chatbot interface and conversation handling |
| `src/routes/documents.tsx` | Resume Builder and Cover Letter Generator |
| `src/lib/career.ts` | Career-stage definitions and context |
| `src/lib/document-download.ts` | PDF generation |
| `src/components/career-provider.tsx` | Career profile and authentication-related state |

*File paths and technical descriptions should be checked against the final repository before submission.*

---

## 5. Prompt engineering

Each AI tool uses a structured prompt approach. The prompts define:

- **Role:** the type of assistant the AI should act as, such as a business communication writer or resume editor.
- **Task:** the specific outcome the user needs.
- **Context:** information supplied by the user, including audience, career stage and target role where relevant.
- **Output format:** headings, lists, tables or other structures required in the response.
- **Rules:** accuracy, tone, content boundaries and tool-specific instructions.

Shared prompt rules instruct the AI to be clear and organised, avoid inventing facts or credentials, use placeholders when information is missing, and remind users that AI output requires human review.

### Sample prompts for users

**Smart Email Generator**

> Write a professional follow-up email to a recruiter after an interview. Keep the tone friendly and respectful, thank them for the opportunity and ask about the next steps. Do not invent interview details.

**Meeting Notes Summarizer**

> Summarise these meeting notes into an overview, key discussion points, decisions, action items, responsible people and deadlines. If a person or deadline is not specified, state that it was not provided.

**AI Task & Career Planner**

> Organise my tasks for the coming week according to urgency and importance. Consider my available hours and deadlines, prioritise the most important tasks and create a realistic weekly schedule.

**AI Research Assistant**

> Analyse the source text I provide. Summarise its main points, identify relevant information for the role I am considering and distinguish information stated in the source from assumptions or points that need checking.

**Resume Builder**

> Create an ATS-conscious resume using the education, skills and experience I provide. Improve the wording and structure, but do not invent qualifications, employment history, dates, skills or achievements.

**Cover Letter Generator**

> Write a professional cover letter tailored to the job description and my supplied experience. Highlight relevant skills and achievements without claiming experience or qualifications I have not provided.

---

## 6. Responsible AI, privacy and security

### Responsible AI

CareerMate AI includes a visible reminder that AI-generated information may be inaccurate and should be reviewed. Users are advised to verify company and role details and not to include confidential information they are not authorised to share.

Prompt rules for career documents instruct the AI not to invent qualifications, employment history, skills or achievements. Users can edit the generated content and remain responsible for the final version.

The Research Assistant does not have live web access. Its output may therefore be out of date and should be checked against reliable, current sources.

### Privacy and security

The project includes authentication-related checks, user-specific career-profile access and browser storage designed to associate saved drafts with the signed-in user. A clear-drafts option is provided in Settings.

The authentication and storage protections were added during the development process. The final live verification of sign-in enforcement, user separation, sign-out cleanup and clearing saved drafts remains important before describing these protections as fully tested.

---

## 7. Testing and quality assurance

Testing involved code review and browser-preview checks. The development audit identified issues, and targeted prompts were used to address them.

| Area | Reported test result |
|---|---|
| AI tool responses | Several generators and tools were tested in the browser; consult the latest test record for the exact tools and test cases completed. |
| Chatbot conversation memory | Tested: the chatbot recalled earlier conversation content and the conversation remained after refresh. |
| Meeting summary structure | Tested: decisions, action items and a Deadlines section were displayed. |
| Markdown tables | Tested after adding table rendering support. |
| Resume ATS tips | Tested on screen; ATS tips were excluded from the PDF output. |
| Resume and cover-letter PDF downloads | Both downloads were tested. |
| Saved output after refresh | A meeting summary remained after refresh. |
| Mobile layout | Tested at a phone-sized viewport; sidebar navigation worked and no horizontal overflow was observed. |
| Sign-in enforcement for AI requests | Implemented; final live verification still required. |
| Career-stage effect on output | Implemented; a controlled comparison test is still required. |
| Copy, Regenerate and error handling | Implemented; complete live verification still required. |
| User-specific storage and sign-out cleanup | Implemented; final live verification still required. |

Screenshots and the demo recording should be included or linked as supporting evidence. Do not mark an item as verified unless it has been tested.

---

## 8. Design

The application uses a clean, minimalist SaaS-style interface with a neutral colour palette and sage-green accents.

| Design role | Colour |
|---|---|
| Warm ivory | `#E8E5DC` |
| Soft cream | `#F7F6F1` |
| White cards | `#FFFFFF` |
| Sage highlight | `#A3B18A` |
| Deep sage | `#6B7D5C` |
| Charcoal text | `#333A32` |

The layout includes a collapsible desktop sidebar and a slide-out mobile menu. Tool pages use cards and responsive layouts to keep forms and generated output accessible on different screen sizes.

---

## 9. How to use the application

1. Open CareerMate AI.
2. Go to Settings and sign in if required.
3. Select a career stage and enter an experience level and target role.
4. Choose an AI tool from the dashboard or sidebar.
5. Complete the relevant form or enter your notes or question.
6. Generate a response.
7. Review and edit the result before using it. Copy, regenerate or download where those options are available.
8. Use Settings to clear saved drafts if needed.

### Running locally

Prerequisites: Node.js, npm and access to the repository and required project services.

```bash
git clone <your-repository-url>
cd <repository-name>
npm install
npm run dev
```

Required Lovable Cloud, authentication and AI Gateway configuration must be available for connected functionality to work. The local development address will be shown in the terminal.

---

## 10. Limitations

- Dashboard application and progress figures are sample data, not a live job application tracker.
- Browser-stored drafts do not automatically synchronise across devices.
- The Research Assistant does not have live web access.
- AI-generated content can be inaccurate and requires human review.
- PDF documents use a simple, single-column layout.
- Some authentication, privacy and personalisation behaviours still require final live verification.

---

## 11. Future improvements

Possible future enhancements include:

- A fully functional job application tracker.
- Cloud-based document storage and synchronisation across devices.
- Uploading an existing CV to pre-fill the Resume Builder.
- Additional resume templates for different industries and regions.
- Interview practice with AI-generated feedback.
- More comprehensive automated and manual security testing.

---

## 12. Reflection

[Complete this section in your own words before submission. Reflect on what you learned about prompt engineering, responsible AI and building with AI tools. Describe the challenges you encountered, how you used audits and targeted prompts to address them, and what you would improve if you continued the project.]

---

## 13. Project evidence and links

- **Live application:** https://taskcraft-ai-companion.lovable.app
- **GitHub repository:** https://github.com/shreeyaramlugan/CareerMate-AI-Assistant
- **Demo recording:** https://github.com/shreeyaramlugan/CareerMate-AI-Assistant/blob/main/walkthrough.mp4
- **Short project documentation:** https://github.com/shreeyaramlugan/CareerMate-AI-Assistant/blob/main/CAPACITI_PROJECT_SUMMARY.md
- **Prompt log:** https://github.com/shreeyaramlugan/CareerMate-AI-Assistant/blob/main/PROMPTING.md

---

## 14. Development with Lovable

CareerMate AI was built and refined using [Lovable](https://lovable.dev/).

[Open the project in the Lovable editor](https://lovable.dev/projects/604cc767-716c-46ce-a704-027505cc2977).

The project was developed through an iterative process: an initial workplace productivity assistant was created, its branding and scope were adapted to career and workplace use cases, and audits were used to identify and fix issues. The separate `PROMPTING.md` file records the main build, audit and fix prompts used during this process.

