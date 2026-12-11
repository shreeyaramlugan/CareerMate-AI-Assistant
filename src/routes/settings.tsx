import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Settings, Save, LogOut, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { useCareer, clearSavedDrafts } from "@/components/career-provider";
import { CAREER_STAGES } from "@/lib/career";
import { PageHeader } from "@/components/tool-page";
import { Field, Choice } from "@/components/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Disclaimer } from "@/components/disclaimer";
export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Career Profile & Settings — CareerMate AI" }, { name: "description", content: "Personalise CareerMate AI for your career stage, experience and goals." }, { property: "og:title", content: "Career Profile & Settings — CareerMate AI" }, { property: "og:description", content: "Personalise your career journey and AI assistance." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: SettingsPage,
});
function SettingsPage() {
  const { profile, save, user, ready } = useCareer();
  const [draft, setDraft] = useState(profile);
  const [saving, setSaving] = useState(false);
  useEffect(() => setDraft(profile), [profile]);
  async function signIn(provider: "google" | "lovable") {
    try { const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin + "/settings" }); if (result.error) toast.error("Sign-in could not be completed. Please try again."); } catch { toast.error("Sign-in could not be completed. Please try again."); }
  }
  return <div className="mx-auto max-w-4xl space-y-8 p-4 md:p-8">
    <PageHeader icon={<Settings />} title="Settings" desc="Your profile. Your next chapter." />
    <section className="space-y-5 border-b border-border pb-8">
      <h2 className="text-lg font-semibold">Career profile</h2>
      <form className="grid max-w-2xl gap-5 sm:grid-cols-2" onSubmit={async (e) => { e.preventDefault(); setSaving(true); try { await save(draft); toast.success(user ? "Career profile saved" : "Profile applied for this visit"); } catch (err) { toast.error(err instanceof Error ? err.message : "Unable to save profile"); } finally { setSaving(false); } }}>
        <Field id="name" label="Your name"><Input id="name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></Field>
        <Field id="stage" label="Career stage"><Choice id="stage" value={draft.stage} onChange={(stage) => setDraft({ ...draft, stage })} options={[...CAREER_STAGES]} /></Field>
        <Field id="experience" label="Experience level"><Input id="experience" value={draft.experience} placeholder="e.g. Graduate or 5 years in marketing" onChange={(e) => setDraft({ ...draft, experience: e.target.value })} /></Field>
        <Field id="target-role" label="Target role"><Input id="target-role" value={draft.target_role} onChange={(e) => setDraft({ ...draft, target_role: e.target.value })} placeholder="e.g. Junior analyst" /></Field>
        <Button disabled={saving || !ready} type="submit" className="sm:col-span-2 sm:justify-self-start"><Save />{saving ? "Saving…" : "Save profile"}</Button>
      </form>
    </section>
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Account</h2>
      {user ? <><p className="break-words text-sm text-muted-foreground">Signed in as {user.email}</p><Button variant="outline" onClick={async () => { const { error } = await supabase.auth.signOut(); if (error) toast.error("Unable to sign out"); else { clearSavedDrafts(); toast.success("Signed out"); } }}><LogOut />Sign out</Button></> : <><p className="text-sm text-muted-foreground">Sign in to keep your career profile across visits. Without signing in, changes last for this visit only.</p><div className="flex flex-wrap gap-3"><Button variant="outline" className="google-sign-in" onClick={() => void signIn("google")}><svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google</Button><Button variant="outline" onClick={() => void signIn("lovable")}><LovableMark />Continue with Lovable</Button></div></>}
      <Button variant="outline" onClick={() => { clearSavedDrafts(); toast.success("Saved drafts cleared"); }}><Trash2 />Clear my saved drafts</Button>
    </section><Disclaimer />
  </div>;
}
