import { ShieldAlert } from "lucide-react";

export function Disclaimer() {
  return (
    <div className="flex gap-3 rounded-lg border border-border bg-warning p-3 text-sm text-warning-foreground">
      <ShieldAlert className="mt-0.5 size-4 shrink-0" />
      <p>
        <strong>Responsible AI:</strong> Outputs are AI-generated and may be inaccurate or incomplete. Review, edit and
        verify before sharing. Don't enter confidential, personal or sensitive data you aren't permitted to share.
      </p>
    </div>
  );
}
