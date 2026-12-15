import { AlertTriangle } from "lucide-react";

export function DisclaimerBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="note"
      className="flex gap-4 border border-brass-400/35 bg-brass-400/5 px-4 py-4 text-sm leading-relaxed text-ivory-100 sm:px-5"
    >
      <AlertTriangle aria-hidden strokeWidth={1.25} className="mt-0.5 size-4 shrink-0 text-brass-400" />
      <p>
        {compact
          ? "Literature lookup only — not a diagnosis or a treatment plan."
          : "This tool retrieves plants from three published papers. It cannot examine a pulse, a tongue, or a lesion, and it does not name a disease. Talk to a dermatologist or a qualified healer before using any herb, especially with other medicines."}
      </p>
    </div>
  );
}
