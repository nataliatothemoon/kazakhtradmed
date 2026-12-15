import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlantCard } from "@/components/catalog/plant-card";
import { Container } from "@/components/site/container";
import { DisclaimerBanner } from "@/components/site/disclaimer";
import { Eyebrow } from "@/components/site/label";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section";
import { Globe } from "@/components/visuals/globe";
import { buttonVariants } from "@/components/ui/button";
import { catalogStats, featuredPlants } from "@/lib/plants/catalog";
import { cn } from "cn";

const delay = (ms: number) => ({ "--intro-delay": `${ms}ms` }) as CSSProperties;

export default function HomePage() {
  const stats = catalogStats();
  const featured = featuredPlants();
  const meta = [
    [stats.plants, "plant records"],
    [stats.traditionalUses, "traditional-use rows"],
    [stats.assays, "lab assay values"],
    [stats.sources, "canonical papers"],
  ] as const;

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden"
      >
        <div aria-hidden className="guides pointer-events-none absolute inset-0 -z-20 opacity-70" />
        <div
          aria-hidden
          className="intro pointer-events-none absolute -right-[22%] top-[6%] -z-10 w-[135%] max-w-none opacity-50 sm:-right-[6%] sm:top-1/2 sm:w-[78vw] sm:-translate-y-[46%] sm:opacity-80 lg:-right-[4%] lg:w-[min(62vw,120svh)]"
          style={delay(150)}
        >
          <Globe className="h-auto w-full" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_80%,rgba(6,8,7,0.94)_0%,rgba(6,8,7,0.62)_45%,transparent_78%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-ink-950 to-transparent"
        />

        <Container className="relative flex flex-1 flex-col justify-end pt-24 pb-12 sm:pb-16 lg:pt-28">
          <div className="intro flex items-center gap-4" style={delay(100)}>
            <span aria-hidden className="h-px w-10 bg-sage-400/70" />
            <Eyebrow className="text-sage-300">Ethnobotany, cited</Eyebrow>
          </div>

          <h1
            id="hero-title"
            className="intro mt-6 max-w-5xl font-serif text-[clamp(2.75rem,8.4vw,7.25rem)] leading-[0.98] font-light tracking-[-0.02em] text-balance text-ivory-50"
            style={{ ...delay(250), fontVariationSettings: '"opsz" 144' }}
          >
            A steppe pharmacopoeia you can actually source.
          </h1>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p
                className="intro max-w-2xl font-serif text-[clamp(1.15rem,1.9vw,1.55rem)] leading-[1.4] font-light text-ivory-100 text-pretty"
                style={delay(450)}
              >
                Browse medicinal-food plants documented among Kazakh communities in
                Altay, skin-plant monographs from Kazakhstan’s flora, and Artemisia
                enzyme assays from Central Asia. Every claim stays attached to a paper.
              </p>

              <div className="intro mt-9 flex flex-col gap-3 sm:flex-row" style={delay(600)}>
                <Link href="/plants" className={cn(buttonVariants({ size: "lg" }), "justify-between sm:min-w-64")}>
                  Open the catalog
                  <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/consult"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "justify-between sm:min-w-64")}
                >
                  Skin symptom lookup
                  <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </Container>

        <div className="intro relative border-t hairline bg-ink-950/60 backdrop-blur-[2px]" style={delay(800)}>
          <Container>
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {meta.map(([value, label], i) => (
                <div
                  key={label}
                  className={cn(
                    "py-5 pr-4 lg:py-6",
                    i % 2 === 1 && "border-l pl-4 hairline sm:pl-6",
                    i > 1 && "border-t hairline lg:border-t-0",
                    i > 0 && "lg:border-l lg:pl-6 hairline",
                  )}
                >
                  <dt>
                    <Eyebrow className="text-ivory-400">{label}</Eyebrow>
                  </dt>
                  <dd className="mt-1.5 font-serif text-4xl font-light text-ivory-50">{value}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
      </section>

      <Container className="py-14 sm:py-16">
        <Reveal>
          <DisclaimerBanner />
        </Reveal>
      </Container>

      <section aria-labelledby="featured-title" className="border-t hairline py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              id="featured-title"
              index="01"
              eyebrow="Featured records"
              title="Start with these records"
            />
            <Reveal delay={200}>
              <Link href="/plants" className={cn(buttonVariants({ variant: "outline" }), "justify-between sm:min-w-48")}>
                View all
                <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((plant, i) => (
              <Reveal key={plant.id} delay={(i % 4) * 80} className="h-full">
                <PlantCard plant={plant} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
