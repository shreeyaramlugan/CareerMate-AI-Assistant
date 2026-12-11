# CareerMate AI – AI-Powered Career & Workplace Productivity Assistant

**Your career journey, made easier.**

CareerMate AI is an AI-powered web application designed to help graduates, job seekers, career changers and working professionals manage career development and workplace tasks.

It combines seven AI tools in one platform to simplify repetitive tasks, improve productivity and support career growth. Users can generate professional emails, summarise meeting notes, organise tasks, research information, ask career-related questions, build resumes and create tailored cover letters.

The application uses structured AI prompts, career-stage personalisation and editable AI-generated content to provide practical assistance while keeping users in control.

## Features

CareerMate AI includes seven AI-powered tools:

| Tool | Description |
|---|---|
| **Smart Email Generator** | Creates professional workplace emails, job application emails, recruiter messages and interview follow-ups with different tones and lengths. |
| **Meeting Notes Summarizer** | Converts meeting notes, interview notes and networking conversations into summaries, key points, decisions, action items and deadlines. |
| **AI Task & Career Planner** | Prioritises tasks according to urgency and importance and creates daily or weekly schedules. |
| **AI Research Assistant** | Summarises articles, researches companies and industries, analyses job descriptions and simplifies complex information. |
| **AI Workplace & Career Chatbot** | Provides conversational assistance for workplace, career development and job-related questions. |
| **Resume Builder** | Creates ATS-friendly resumes using the user's supplied education, skills and experience, with resume improvement suggestions. |
| **Cover Letter Generator** | Generates tailored cover letters based on the user's experience and the job description. |

### Additional functionality

- Personalised experience for graduates, first-time job seekers and experienced professionals.
- Career profile settings, including career stage, experience level and target role.
- Editable AI-generated responses.
- Copy, regenerate and download options.
- PDF downloads for resumes and cover letters.
- Dashboard with quick access to tools and sample progress information.
- Responsive layout for desktop and mobile devices.
- Sign-in functionality and user-specific saved drafts.
- Responsible AI notices and safeguards against invented qualifications or experience.

## Technology Stack

| Area | Technology |
|---|---|
| Development platform | Lovable |
| Front end | React and TypeScript |
| Application framework | TanStack Router / Start |
| Styling | Tailwind CSS |
| UI components | shadcn/ui |
| AI integration | Lovable AI Gateway |
| Backend and database | Lovable Cloud (Supabase) |
| Authentication | Google and Lovable sign-in |
| AI request validation | Zod |
| PDF generation | jsPDF |
| Text and table rendering | react-markdown and remark-gfm |
| Testing | Vitest |

## AI and Prompt Engineering

Each AI tool uses structured prompts designed around a specific role, task, output format and set of rules.

Prompts also incorporate the user's career stage, experience level and target role to make responses more relevant.

Responsible AI rules instruct the system to:

- Avoid inventing qualifications, employment history, skills or achievements.
- Use placeholders when information is missing.
- Keep resume and cover letter content truthful to the user's supplied experience.
- Encourage users to verify AI-generated information.
- Remind users that AI supports, rather than replaces, human judgement.

## Responsible AI and Privacy

CareerMate AI is designed with responsible AI practices in mind.

- Users are reminded to review AI-generated information before using it.
- AI-generated resumes and cover letters must reflect genuine experience.
- AI requests include authentication checks.
- Career profiles are stored in the database with user-specific access controls.
- Saved drafts and chat history are stored in the user's browser using user-specific storage keys.
- Users can clear their saved drafts through Settings.

Some security changes have been implemented but still require final live verification.

## Limitations

- Dashboard application and progress figures are sample data.
- Saved drafts are stored in the browser and do not automatically synchronise across devices.
- The Research Assistant does not have live web access, so information may be outdated.
- AI-generated content may contain errors and should be reviewed.
- Resume and cover letter PDF layouts currently use a simple, ATS-friendly single-column design.

## Future Improvements

Potential future enhancements include:

- A fully functional job application tracker.
- Cloud-based document and draft storage.
- Uploading existing resumes to pre-fill information.
- Additional resume templates for different industries.
- Interview practice with AI-generated feedback.

## Getting Started

### Prerequisites

You will need:

- Node.js
- npm
- Access to the project repository

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate into the project folder:

```bash
cd <repository-name>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at the local development address shown in your terminal.

**Note:** Required Lovable Cloud, authentication and AI Gateway configuration must also be available for the connected AI functionality to work.

## Development with Lovable

This project was built and developed using [Lovable](https://lovable.dev/).

Continue developing the project in the [Lovable editor](https://lovable.dev/projects/604cc767-716c-46ce-a704-027505cc2977).

Lovable provides an AI-powered development environment that allows changes to be made through natural-language prompts.

- **Ship faster:** Describe the features or improvements you want, and Lovable helps implement them.
- **Stay in sync:** Changes made in Lovable can be committed to the connected GitHub repository.
- **Full ownership:** The project code can be managed through GitHub and developed further locally.

## Project Documentation

The project documentation covers:

- Problem statement and solution overview.
- Target users and application features.
- Technical architecture.
- Prompt engineering approach and sample prompts.
- Responsible AI, privacy and security.
- Testing and quality assurance.
- Challenges, improvements and future development.

## Project Information

**Project:** CareerMate AI

**Project type:** AI-powered career and workplace productivity assistant

**Developed using:** Lovable, React, TypeScript and Lovable AI Gateway

**Programme:** CAPACITI

**Developer:** [Shreeya Ramlugan]

**Live application:** 
