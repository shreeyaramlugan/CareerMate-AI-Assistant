import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { EMPTY_PROFILE, type CareerProfile, normalizeStage } from "@/lib/career";
export function clearSavedDrafts() {
  try { Object.keys(localStorage).filter((k) => k.startsWith("careermate-")).forEach((k) => localStorage.removeItem(k)); } catch { /* storage unavailable */ }
}
const CareerContext = createContext<{ profile: CareerProfile; user: User | null; ready: boolean; save: (p: CareerProfile) => Promise<void>; activity: string[]; record: (label: string) => void }>({ profile: EMPTY_PROFILE, user: null, ready: false, save: async () => {}, activity: [], record: () => {} });
export function CareerProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [activity, setActivity] = useState<string[]>([]);
  useEffect(() => {
    let active = true;
    async function load(next: User | null) {
      if (!active) return;
      setUser(next); setProfile(EMPTY_PROFILE); setReady(false);
      if (next) {
        const { data, error } = await supabase.from("career_profiles").select("name,stage,experience,target_role").eq("user_id", next.id).maybeSingle();
        if (!active) return;
        if (error) toast.error("Your career profile could not be loaded.");
        if (data) setProfile({ ...data, stage: normalizeStage(data.stage) });
      }
      if (active) setReady(true);
    }
    void supabase.auth.getSession().then(({ data }) => load(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") clearSavedDrafts();
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") void load(session?.user ?? null);
    });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, []);
  async function save(next: CareerProfile) {
    if (user) {
      const { error } = await supabase.from("career_profiles").upsert({ ...next, user_id: user.id, updated_at: new Date().toISOString() });
      if (error) throw new Error("Your profile could not be saved. Please try again.");
    }
    setProfile(next);
  }
  return <CareerContext.Provider value={{ profile, user, ready, save, activity, record: (label) => setActivity((a) => [label, ...a].slice(0, 6)) }}>{children}</CareerContext.Provider>;
}
export const useCareer = () => useContext(CareerContext);
