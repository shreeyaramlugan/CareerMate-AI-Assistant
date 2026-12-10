CREATE TABLE public.career_profiles (user_id uuid PRIMARY KEY, name text NOT NULL DEFAULT '', stage text NOT NULL DEFAULT 'First-time job seeker', experience text NOT NULL DEFAULT '', target_role text NOT NULL DEFAULT '', updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, INSERT, UPDATE, DELETE ON public.career_profiles TO authenticated;
GRANT ALL ON public.career_profiles TO service_role;
ALTER TABLE public.career_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own career profile" ON public.career_profiles FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Create own career profile" ON public.career_profiles FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Update own career profile" ON public.career_profiles FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Delete own career profile" ON public.career_profiles FOR DELETE TO authenticated USING (user_id = (select auth.uid()));