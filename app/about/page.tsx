import { DisclaimerBanner } from "@/components/site/disclaimer";
import { PageShell, SectionHeader } from "@/components/site/section";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageShell className="space-y-12">
      <SectionHeader as="h1" eyebrow="About" title="About this catalog" />
      <DisclaimerBanner />
      <div className="max-w-2xl space-y-6 text-base leading-relaxed text-ivory-300 text-pretty sm:text-lg">
        <p>
          Dala dári (steppe medicine) is an MVP educational catalog. It does not
          practice Kazakh traditional diagnostics. Pulse reading, tongue and eye
          inspection, palpation, hemoscanning, and clinic lab panels stay with
          practitioners.
        </p>
        <p>
          What it can do is retrieve plants whose published traditional uses or
          assays match a search or a skin-symptom questionnaire. Recommendations
          are lookups, not inventions: the software is not allowed to add a
          species or a dose that is missing from the JSON catalog.
        </p>
        <p>
          Local names from the Altay table are stored as published (often Chinese
          transcriptions of Kazakh names). English common names appear only when
          a paper used them.
        </p>
        <p>
          Tell a clinician about other medicines before using any herb. This
          prototype does not run a herb–drug interaction engine.
        </p>
      </div>
    </PageShell>
  );
}
