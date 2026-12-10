import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, CheckCheck, ArrowRight, UserRound, Clock3, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Disclaimer } from "@/components/disclaimer";
import { useCareer } from "@/components/career-provider";
import { NAV } from "@/lib/nav";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Dashboard — CareerMate AI" }, { name: "description", content: "Your career journey, made easier. Plan applications, prepare interviews and manage workplace tasks with CareerMate AI." }, { property: "og:title", content: "Dashboard — CareerMate AI" }, { property: "og:description", content: "Your personal career and workplace productivity dashboard." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Dashboard,
});
const SAMPLE_APPLICATIONS = [
  { role: "Junior Marketing Associate", company: "Northstar Studio", status: "Interview", date: "Fri, 11 Dec" },
  { role: "Graduate Business Analyst", company: "Evergreen Partners", status: "Applied", date: "Mon, 7 Dec" },
  { role: "Project Coordinator", company: "Forma Collective", status: "Draft", date: "Wed, 9 Dec" },
];
function Dashboard() {
  const { profile, activity } = useCareer();
  const tools = NAV.filter((n) => n.url !== "/" && n.url !== "/settings");
  return <div className="mx-auto max-w-7xl space-y-8 p-4 md:p-8 lg:p-10">
    <section className="flex flex-wrap items-start justify-between gap-5 border-b border-border pb-7">
      <div><p className="mb-2 text-xs font-medium uppercase text-muted-foreground">Your next chapter starts here</p><h1 className="text-3xl font-semibold">Welcome{profile.name ? `, ${profile.name}` : " to CareerMate AI"}.</h1><p className="mt-2 text-muted-foreground">Your career journey, made easier.</p></div>
      <Button asChild variant="outline"><Link to="/settings"><UserRound />Career profile<ArrowUpRight /></Link></Button>
    </section>
    <section className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
      <div className="flex items-center gap-3"><div className="flex size-11 items-center justify-center rounded-lg bg-accent text-accent-foreground"><UserRound className="size-5" /></div><div><p className="font-medium">{profile.stage}</p><p className="text-sm text-muted-foreground">{profile.target_role || "A fresh perspective on your next opportunity"}</p></div></div><span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Sparkles className="size-4 text-accent-foreground" />Personalised for your career stage</span>
    </section>
    <section><div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-semibold">Your journey at a glance</h2><span className="rounded bg-secondary px-2 py-1 text-xs text-muted-foreground">Sample data</span></div>
      <div className="grid gap-4 sm:grid-cols-3">{[{ icon: BriefcaseBusiness, value: "3", label: "Job applications", note: "One opportunity in interview stage" }, { icon: CalendarDays, value: "1", label: "Upcoming interviews", note: "Friday · Northstar Studio" }, { icon: CheckCheck, value: "3", label: "Pending tasks", note: "Small steps, meaningful progress" }].map((s) => <Card key={s.label} className="shadow-elegant"><CardContent className="p-5"><div className="flex items-center justify-between"><p className="text-sm text-muted-foreground">{s.label}</p><s.icon className="size-5 text-accent-foreground" /></div><p className="my-3 text-3xl font-semibold">{s.value}</p><p className="text-xs text-muted-foreground">{s.note}</p></CardContent></Card>)}</div>
    </section>
    <section><div className="mb-4 flex flex-wrap items-end justify-between gap-2"><div><h2 className="text-lg font-semibold">A little help for every next step</h2><p className="mt-1 text-sm text-muted-foreground">Your career and workplace toolkit.</p></div><span className="text-xs text-muted-foreground">6 AI assistants</span></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{tools.map((t) => <Link key={t.url} to={t.url} className="group"><Card className="h-full transition-colors group-hover:border-primary-hover"><CardContent className="p-5"><div className="mb-4 flex items-center justify-between"><div className="flex size-10 items-center justify-center rounded-md bg-accent text-accent-foreground"><t.icon className="size-5" /></div><ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" /></div><h3 className="font-semibold">{t.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.desc}</p></CardContent></Card></Link>)}</div></section>
    <section className="grid gap-8 lg:grid-cols-5">
      <div className="min-w-0 lg:col-span-3"><div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-semibold">Job applications</h2><span className="text-xs text-muted-foreground">Sample data</span></div><div className="divide-y divide-border border-y border-border">{SAMPLE_APPLICATIONS.map((a) => <div key={a.company} className="flex flex-wrap items-center justify-between gap-3 py-4"><div><p className="text-sm font-medium">{a.role}</p><p className="mt-1 text-xs text-muted-foreground">{a.company} · {a.date}</p></div><span className="rounded bg-accent px-2.5 py-1 text-xs text-accent-foreground">{a.status}</span></div>)}</div><Button asChild variant="link" className="mt-2 px-0"><Link to="/documents">Prepare an application<ArrowRight /></Link></Button></div>
      <div className="space-y-6 lg:col-span-2"><div><div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-semibold">Weekly progress</h2><span className="text-xs text-muted-foreground">Sample data</span></div><div className="mb-2 flex justify-between text-sm"><span>4 of 7 steps complete</span><span className="font-semibold">57%</span></div><div role="progressbar" aria-label="Sample weekly productivity" aria-valuenow={57} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded bg-secondary"><div className="h-full w-[57%] bg-primary-hover" /></div><p className="mt-2 text-xs text-muted-foreground">A steady week. Keep moving forward.</p></div><div><h3 className="mb-2 font-medium">Up next <span className="text-xs font-normal text-muted-foreground">· Sample data</span></h3>{["Prepare interview examples", "Tailor a cover letter", "Research a target company"].map((label, i) => <Link key={label} to={i === 0 ? "/chat" : i === 1 ? "/documents" : "/research"} className="flex items-center justify-between gap-2 border-b border-border py-3 text-sm"><span className="flex items-center gap-2"><Clock3 className="size-4 shrink-0 text-muted-foreground" />{label}</span><ArrowUpRight className="size-4 shrink-0" /></Link>)}</div></div>
    </section>
    <section className="border-t border-border pt-5"><h2 className="mb-3 text-lg font-semibold">Recent activity</h2>{activity.length ? <ul className="space-y-2">{activity.map((label, i) => <li key={`${label}-${i}`} className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCheck className="size-4 text-accent-foreground" />{label} · Draft created this visit</li>)}</ul> : <p className="text-sm text-muted-foreground">No drafts yet this visit.</p>}</section><Disclaimer />
  </div>;
}
