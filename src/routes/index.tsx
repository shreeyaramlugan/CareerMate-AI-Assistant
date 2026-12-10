import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, ShieldCheck, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Disclaimer } from "@/components/disclaimer";
import { NAV } from "@/lib/nav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — WorkPilot AI" },
      { name: "description", content: "AI Workplace Productivity Assistant: emails, meeting notes, planning, research and chat." },
      { property: "og:title", content: "Dashboard — WorkPilot AI" },
      { property: "og:description", content: "AI Workplace Productivity Assistant: emails, meeting notes, planning, research and chat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const STATS = [
  { icon: Zap, label: "AI tools", value: "5" },
  { icon: Clock, label: "Avg. draft time", value: "< 30s" },
  { icon: ShieldCheck, label: "Human review", value: "Always" },
];

function Dashboard() {
  const tools = NAV.filter((n) => n.url !== "/");
  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4 md:p-8">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-primary p-8 text-primary-foreground shadow-elegant md:p-10">
        <p className="text-sm font-medium opacity-80">AI Workplace Productivity Assistant</p>
        <h1 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">Helps people manage their job search, write applications and prepare for interviews</h1>
        <p className="mt-3 max-w-xl opacity-90">Draft emails, summarise meetings, plan your week and research topics — with editable AI outputs you stay in control of.</p>
      </section>
      <div className="grid gap-4 sm:grid-cols-3">
        {STATS.map((s) => (
          <Card key={s.label}><CardContent className="flex items-center gap-4 p-5">
            <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground"><s.icon className="size-5" /></div>
            <div><p className="text-xl font-semibold">{s.value}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
          </CardContent></Card>
        ))}
      </div>
      <section>
        <h2 className="mb-4 text-lg font-semibold">Your AI tools</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.url} to={t.url} className="group">
              <Card className="h-full transition-all group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-elegant">
                <CardContent className="space-y-3 p-6">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground"><t.icon className="size-5" /></div>
                  <h3 className="font-semibold">{t.title}</h3>
                  <p className="text-sm text-muted-foreground">{t.desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      <Disclaimer />
    </div>
  );
}
