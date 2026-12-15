import Link from "next/link";
import { notFound } from "next/navigation";
import { CitationChip } from "@/components/catalog/citation-chip";
import { DisclaimerBanner } from "@/components/site/disclaimer";
import { Badge } from "@/components/ui/badge";
import { Eyebrow } from "@/components/site/label";
import { PageShell } from "@/components/site/section";
import { getPlant, plants } from "@/lib/plants/catalog";

export function generateStaticParams() {
  return plants.map((plant) => ({ slug: plant.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plant = getPlant(slug);
  return { title: plant?.scientificName ?? "Plant" };
}

export default async function PlantPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plant = getPlant(slug);
  if (!plant) notFound();

  return (
    <PageShell>
      <article className="space-y-12">
        <header className="space-y-5">
          <div className="flex items-center gap-4">
            <Link href="/plants" className="mono-label text-sage-300 transition-colors hover:text-ivory-50">
              ← Catalog
            </Link>
            <span aria-hidden className="h-px w-10 bg-ivory-50/25" />
            <Eyebrow>{plant.family}</Eyebrow>
          </div>
          <h1 className="serif-display text-[clamp(2.4rem,6.4vw,5.5rem)] text-balance text-ivory-50 italic">
            {plant.scientificName}
          </h1>
          <p className="font-serif text-xl font-light text-ivory-300 sm:text-2xl">
            {[plant.names.english, plant.names.chinese].filter(Boolean).join(" · ")}
          </p>
          <div className="mono-label flex flex-wrap gap-x-6 gap-y-1 pt-2 text-ivory-400">
            {plant.habit ? <span>{plant.habit}</span> : null}
            {plant.harvestStatus ? <span>harvest: {plant.harvestStatus}</span> : null}
            {plant.voucher ? <span>voucher {plant.voucher}</span> : null}
          </div>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {plant.applicationTags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                render={
                  <Link href={`/plants?tag=${encodeURIComponent(tag)}`} />
                }
              >
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        <DisclaimerBanner compact />

        {plant.regions.length > 0 ? (
          <p className="text-sm text-ivory-400">
            Regions noted: {plant.regions.join("; ")}
          </p>
        ) : null}

        <section className="space-y-6">
          <SectionTitle index="01">Traditional uses</SectionTitle>
          {plant.traditionalUses.length === 0 ? (
            <p className="text-ivory-400">
              No traditional-use row is encoded for this species in the current
              papers. Lab assays may still be listed below.
            </p>
          ) : (
            <div className="space-y-4">
              {plant.traditionalUses.map((use, index) => (
                <div
                  key={`${use.sourceId}-${index}`}
                  className="space-y-3 rounded-xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6"
                >
                  <p className="font-serif text-xl font-light text-ivory-50">{use.condition}</p>
                  {use.preparation ? (
                    <p className="text-sm text-ivory-100">
                      <span className="mono-label mr-2 text-ivory-400">Preparation as published</span>
                      {use.preparation}
                    </p>
                  ) : null}
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-ivory-400">
                    {use.partUsed ? <span>Part: {use.partUsed}</span> : null}
                    {use.foodUse ? <span>Food: {use.foodUse}</span> : null}
                    {use.useValue != null ? <span>UV {use.useValue}</span> : null}
                    <span>{use.community}</span>
                  </div>
                  <CitationChip sourceId={use.sourceId} locator={use.locator} />
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-6 border-t hairline pt-12">
          <SectionTitle index="02">Phytochemistry</SectionTitle>
          {plant.phytochemistry.length === 0 ? (
            <p className="text-ivory-400">No compound rows encoded yet.</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {plant.phytochemistry.map((item, index) => (
                <li
                  key={`${item.compound}-${index}`}
                  className="space-y-1.5 rounded-lg border hairline px-4 py-3 text-sm"
                >
                  <div className="font-medium text-ivory-50">{item.compound}</div>
                  <div className="text-ivory-400">
                    {[item.class, item.amount, item.extract].filter(Boolean).join(" · ")}
                  </div>
                  <CitationChip sourceId={item.sourceId} locator={item.locator} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="space-y-4 border border-dashed border-ivory-50/20 p-5 sm:p-8">
          <SectionTitle index="03">Laboratory assays</SectionTitle>
          <p className="max-w-3xl text-sm text-ivory-400">
            In vitro measurements from methanol or solvent extracts. These are not
            doses, ointments, or prescriptions.
          </p>
          {plant.bioassays.length === 0 ? (
            <p className="text-ivory-400">No assay values in the encoded papers.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="mono-label border-b hairline text-left text-ivory-400">
                    <th scope="col" className="py-3 pr-4 font-normal">Target</th>
                    <th scope="col" className="py-3 pr-4 font-normal">Value</th>
                    <th scope="col" className="py-3 pr-4 font-normal">Condition</th>
                    <th scope="col" className="py-3 font-normal">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {plant.bioassays.map((assay, index) => (
                    <tr key={`${assay.target}-${index}`} className="border-b hairline align-top">
                      <td className="py-3 pr-4">{assay.target}</td>
                      <td className="py-3 pr-4">
                        {assay.value} {assay.unit} ({assay.metric})
                      </td>
                      <td className="py-3 pr-4">
                        {assay.concentration}; {assay.extract}
                      </td>
                      <td className="py-3">
                        <CitationChip sourceId={assay.sourceId} locator={assay.locator} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {plant.cautions.length > 0 ? (
          <section className="space-y-4 border-t hairline pt-12">
            <SectionTitle index="04">Cautions in the source</SectionTitle>
            {plant.cautions.map((caution, index) => (
              <div key={index} className="space-y-2 border border-destructive/40 bg-destructive/10 p-5 text-sm text-ivory-100">
                <p>{caution.text}</p>
                <CitationChip sourceId={caution.sourceId} locator={caution.locator} />
              </div>
            ))}
          </section>
        ) : null}
      </article>
    </PageShell>
  );
}

function SectionTitle({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-5">
      <Eyebrow className="text-sage-400">{index}</Eyebrow>
      <h2 className="serif-display text-3xl text-ivory-50 sm:text-4xl">{children}</h2>
    </div>
  );
}
