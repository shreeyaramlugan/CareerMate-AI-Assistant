import { ShieldAlert } from "lucide-react";

export function Disclaimer() {
  return (
    <div className="flex gap-3 rounded-lg border border-border bg-warning p-3 text-sm text-warning-foreground">
      <ShieldAlert className="mt-0.5 size-4 shrink-0" />
      <p>
        <strong>Responsible AI:</strong> AI output may be inaccurate. Verify information and company details before use. CVs and cover letters must reflect genuine experience. AI supports, not replaces, human judgement. Do not share confidential information you are not permitted to disclose.
      </p>
    </div>
  );
}
