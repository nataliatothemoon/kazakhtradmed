import { PageShell, SectionHeader } from "@/components/site/section";
import { ConsultForm } from "./consult-form";

export const metadata = { title: "Skin consult" };

export default function ConsultPage() {
  return (
    <PageShell className="space-y-14">
      <SectionHeader
        as="h1"
        eyebrow="Skin consult"
        title="Skin symptom lookup"
        intro="Retrieve catalogued plants whose papers mention similar skin uses. The tool will not tell you whether a rash is eczema or psoriasis."
      />
      <ConsultForm />
    </PageShell>
  );
}
