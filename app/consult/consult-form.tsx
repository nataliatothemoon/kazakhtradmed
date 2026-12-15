"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CitationChip } from "@/components/catalog/citation-chip";
import { DisclaimerBanner } from "@/components/site/disclaimer";
import { Button } from "@/components/ui/button";
import { Label, Textarea } from "@/components/ui/input";
import { matchPlants, SYMPTOM_OPTIONS } from "@/lib/consult/match";
import { hasRedFlags, RED_FLAGS } from "@/lib/consult/safety";
import type { ConsultMatch } from "@/lib/consult/match";

export function ConsultForm() {
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [flags, setFlags] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [underCare, setUnderCare] = useState(false);
  const [matches, setMatches] = useState<ConsultMatch[] | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [summary, setSummary] = useState("");
  const [busy, setBusy] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (blocked || matches) {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [blocked, matches]);

  function toggle(list: string[], value: string, setter: (next: string[]) => void) {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSummary("");
    if (hasRedFlags(flags)) {
      setBlocked(true);
      setMatches([]);
      return;
    }
    setBlocked(false);
    const next = matchPlants(symptoms, notes);
    setMatches(next);
    setBusy(true);
    try {
      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tags: symptoms,
          notes,
          plantIds: next.map((row) => row.plant.id),
        }),
      });
      if (!response.ok) return;
      const data = (await response.json()) as { summary?: string };
      if (data.summary) setSummary(data.summary);
    } catch {
      // Local cards already shown.
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <form onSubmit={onSubmit} className="space-y-10">
        <DisclaimerBanner />
        <fieldset className="space-y-4">
          <legend className="serif-display text-2xl text-ivory-50">Skin symptoms</legend>
          <p className="text-sm text-ivory-400">
            This is not a differential diagnosis of eczema versus psoriasis. Tick
            what you want to look up in the catalog.
          </p>
          {SYMPTOM_OPTIONS.map((option) => (
            <label key={option.id} className="flex items-start gap-3 text-sm text-ivory-100">
              <input
                type="checkbox"
                className="mt-0.5"
                checked={symptoms.includes(option.id)}
                onChange={() => toggle(symptoms, option.id, setSymptoms)}
              />
              {option.label}
            </label>
          ))}
        </fieldset>
        <fieldset className="space-y-4">
          <legend className="serif-display text-2xl text-ivory-50">Red flags</legend>
          {RED_FLAGS.map((flag) => (
            <label key={flag.id} className="flex items-start gap-3 text-sm text-ivory-100">
              <input
                type="checkbox"
                className="mt-0.5"
                checked={flags.includes(flag.id)}
                onChange={() => toggle(flags, flag.id, setFlags)}
              />
              {flag.label}
            </label>
          ))}
        </fieldset>
        <div className="space-y-2">
          <Label htmlFor="notes">Optional notes</Label>
          <Textarea
            id="notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Anything already tried, duration, location on the body…"
          />
        </div>
        <label className="flex items-start gap-3 text-sm text-ivory-100">
          <input
            type="checkbox"
            className="mt-0.5"
            checked={underCare}
            onChange={(event) => setUnderCare(event.target.checked)}
          />
          I am already seeing a doctor or traditional practitioner about this.
        </label>
        <Button type="submit" disabled={symptoms.length === 0 && flags.length === 0}>
          Match catalogued plants
        </Button>
      </form>

      <div ref={resultsRef} className="space-y-4 scroll-mt-6">
        {blocked ? (
          <div
            role="alert"
            className="border border-destructive/60 bg-destructive/10 p-6"
          >
            <h2 className="serif-display text-3xl text-ivory-50">Seek urgent care</h2>
            <p className="mt-2">
              Those warning signs are outside this catalog. Do not use herbal
              matching. Contact emergency services or a clinician now.
            </p>
          </div>
        ) : null}

        {matches && !blocked && matches.length === 0 ? (
          <div
            role="status"
            className="border border-dashed border-ivory-50/20 p-6 text-ivory-300"
          >
            No encoded traditional uses matched those tags. Try a broader skin
            tag or browse the catalog.
          </div>
        ) : null}

        {summary ? (
          <div className="rounded-xl bg-card p-4 text-sm ring-1 ring-foreground/10">
            <p className="mono-label mb-2 text-ivory-400">Readable summary of retrieved rows</p>
            <p className="whitespace-pre-wrap">{summary}</p>
            {busy ? <p className="mt-2 text-ivory-400">Writing…</p> : null}
          </div>
        ) : busy ? (
          <p className="text-sm text-ivory-400">Optional summary loading…</p>
        ) : null}

        {matches?.map((row) => {
          const cited = row.matchedUses[0];
          return (
          <article
            key={row.plant.id}
            className="space-y-3 rounded-xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6"
          >
            <h3 className="font-serif text-2xl font-normal italic">
              <Link href={`/plants/${row.plant.id}`} className="hover:underline">
                {row.plant.scientificName}
              </Link>
            </h3>
            <p className="text-sm text-ivory-400">
              {[row.plant.names.english, row.plant.names.chinese, row.plant.family]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {cited ? (
              <>
                <p>{cited.condition}</p>
                {cited.preparation ? (
                  <p className="text-sm text-ivory-100">
                    <span className="mono-label mr-2 text-ivory-400">Preparation as published</span>
                    {cited.preparation}
                  </p>
                ) : null}
                {cited.partUsed ? (
                  <p className="text-sm text-ivory-400">
                    Part: {cited.partUsed}
                  </p>
                ) : null}
              </>
            ) : (
              <p className="text-sm text-ivory-400">
                Tagged for the selected symptoms, without a matching cited
                sentence. Any numbers below are in-vitro assays, not a topical
                recipe.
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {cited ? (
                <CitationChip sourceId={cited.sourceId} locator={cited.locator} />
              ) : null}
            </div>
            {row.plant.bioassays.length > 0 ? (
              <details className="border hairline bg-ink-900 p-4 text-sm">
                <summary className="cursor-pointer text-ivory-100">
                  In vitro assays ({row.plant.bioassays.length}) — not a dose
                </summary>
                <ul className="mt-3 space-y-1 text-ivory-400">
                  {row.plant.bioassays.map((assay, index) => (
                    <li key={`${assay.target}-${index}`}>
                      {assay.target}: {assay.value} {assay.unit} ({assay.metric})
                      {assay.concentration ? `; ${assay.concentration}` : ""}
                      {assay.extract ? `; ${assay.extract}` : ""}
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </article>
          );
        })}
      </div>
    </div>
  );
}
