import Link from "next/link";
import { Container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/label";
import { Mark, Wordmark } from "@/components/site/logo";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t hairline bg-ink-900 pt-16 pb-10 sm:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-[30%] text-center font-serif text-[22vw] leading-[0.8] font-light tracking-[0.06em] whitespace-nowrap text-ivory-50/3 uppercase select-none"
      >
        Dala dári
      </div>

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 text-ivory-50" aria-label={`${site.name}, home`}>
              <Mark className="size-8" />
              <Wordmark className="text-xl" />
            </Link>
            <p className="mt-6 max-w-sm font-serif text-xl leading-snug font-light text-ivory-300">
              A steppe pharmacopoeia, every claim attached to a paper.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <Eyebrow className="text-ivory-400">Catalog</Eyebrow>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ivory-300 transition-colors duration-300 hover:text-ivory-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <Eyebrow className="text-ivory-400">Part of</Eyebrow>
            <p className="mt-5 text-sm text-ivory-300">
              <a
                href={site.parentUrl}
                className="underline decoration-ivory-50/20 underline-offset-4 transition-colors hover:text-ivory-50 hover:decoration-ivory-50/60"
              >
                {site.parentName}
              </a>
              , a long-term institution for the world’s medicinal knowledge.
            </p>
          </div>
        </div>

        <div className="mt-14 space-y-3 border-t hairline pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-ivory-400">
            Educational catalog of published ethnobotany and phytochemistry. Not
            medical advice, not a diagnosis, and not a substitute for a licensed
            clinician or a traditional practitioner.
          </p>
          <p className="mono-label text-ivory-400">
            Records cite Zhao et al. 2025, Berganayeva et al. 2023, and Nurlybekova et al. 2022.
          </p>
        </div>
      </Container>
    </footer>
  );
}
