import { Suspense } from "react";
import { PlantCard } from "@/components/catalog/plant-card";
import { PlantFilters } from "@/components/catalog/plant-filters";
import type { FilterState } from "@/components/catalog/plant-filters";
import { PageShell, SectionHeader } from "@/components/site/section";
import { allFamilies, allTags } from "@/lib/plants/catalog";
import { searchPlants } from "@/lib/plants/search";

type Search = Promise<{
  q?: string;
  tag?: string;
  family?: string;
  evidence?: string;
}>;

export const metadata = { title: "Plant catalog" };

export default async function PlantsPage({
  searchParams,
}: {
  searchParams: Search;
}) {
  const params = await searchParams;
  const evidence =
    params.evidence === "traditional" || params.evidence === "lab"
      ? params.evidence
      : "all";
  const results = searchPlants({
    q: params.q,
    tag: params.tag,
    family: params.family,
    evidence,
  });

  return (
    <PageShell className="space-y-10">
      <SectionHeader
        as="h1"
        eyebrow="Catalog"
        title="Plant catalog"
        intro="Search a condition first — eczema, itch, wound, stomach — or a Latin name, family, or local name. A condition match is listed before a name-only match. Traditional uses and lab assays stay separate on each monograph."
      />
      <Suspense>
        <PlantFilters
          key={[params.q, params.tag, params.family, params.evidence].join("|")}
          tags={allTags()}
          families={allFamilies()}
          initial={initialFilters(params)}
        />
      </Suspense>
      <p className="mono-label border-t hairline pt-6 text-ivory-400">
        {results.length} record{results.length === 1 ? "" : "s"}
        {params.tag ? ` tagged “${params.tag}”` : ""}
        {params.q ? ` matching “${params.q}”` : ""}
      </p>
      {results.length === 0 ? (
        <div className="border border-dashed border-ivory-50/20 p-10 text-center text-ivory-300">
          Nothing matched that condition. Try eczema, itch, wound, or stomach,
          or clear a filter.
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </>
      )}
    </PageShell>
  );
}

function initialFilters(params: {
  q?: string;
  tag?: string;
  family?: string;
  evidence?: string;
}): FilterState {
  return {
    q: params.q ?? "",
    tag: params.tag ?? "all",
    family: params.family ?? "all",
    evidence: params.evidence ?? "all",
  };
}
