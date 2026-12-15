import { Badge } from "@/components/ui/badge";
import { PageShell, SectionHeader } from "@/components/site/section";
import { sources } from "@/lib/plants/catalog";

export const metadata = { title: "Sources" };

export default function SourcesPage() {
  return (
    <PageShell className="space-y-12">
      <SectionHeader
        as="h1"
        eyebrow="Sources"
        title="Sources"
        intro="Catalog records are encoded from three unique papers. Two additional PDFs in the research set are preprint copies of the 2023 skin review and are not encoded twice."
      />
      <div className="space-y-4">
        {sources.map((source) => (
          <article
            key={source.id}
            className="space-y-3 rounded-xl bg-card p-6 ring-1 ring-foreground/10 sm:p-8"
          >
            <div className="flex flex-wrap gap-2">
              {source.canonical ? (
                <Badge>canonical</Badge>
              ) : (
                <Badge variant="secondary">duplicate preprint</Badge>
              )}
              <Badge variant="outline">{source.license}</Badge>
            </div>
            <h2 className="font-serif text-2xl leading-snug font-light text-balance text-ivory-50">{source.title}</h2>
            <p className="text-sm text-ivory-400">
              {source.authors} · {source.journal} {source.year}
            </p>
            <p className="max-w-3xl text-ivory-300">{source.role}</p>
            <p className="text-sm">
              DOI{" "}
              <a
                className="text-sage-300 underline decoration-sage-300/40 underline-offset-4 transition-colors hover:text-ivory-50 hover:decoration-ivory-50/60"
                href={source.url}
              >
                {source.doi}
              </a>
            </p>
            {source.duplicateOf ? (
              <p className="text-sm text-muted-foreground">
                Alias of {source.duplicateOf}. Use the published Molecules 2023
                version for citations.
              </p>
            ) : null}
          </article>
        ))}
      </div>
      <p className="max-w-3xl border-t hairline pt-8 text-sm text-ivory-400">
        CC BY PDFs for the two Molecules papers are stored under{" "}
        <code className="font-mono text-ivory-300">content/sources/</code>. The Altay ethnobotany paper is CC BY-NC-ND;
        this app encodes Table 2 facts with a DOI citation and does not republish
        the article.
      </p>
    </PageShell>
  );
}
