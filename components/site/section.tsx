import type { ReactNode } from "react";
import { Container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/label";
import { Reveal } from "@/components/site/reveal";
import { cn } from "cn";

/** Numbered eyebrow, editorial headline and optional intro. */
export function SectionHeader({
  id,
  index,
  eyebrow,
  title,
  intro,
  as: Heading = "h2",
  className,
}: {
  id?: string;
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <header className={cn("max-w-4xl", className)}>
      <Reveal>
        <div className="flex items-center gap-4">
          {index ? <Eyebrow className="text-sage-400">{index}</Eyebrow> : null}
          {index ? <span aria-hidden className="h-px w-10 bg-ivory-50/25" /> : null}
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      </Reveal>
      <Reveal delay={90}>
        <Heading id={id} className="serif-display mt-6 text-[clamp(2rem,4.6vw,4rem)] text-balance text-ivory-50">
          {title}
        </Heading>
      </Reveal>
      {intro ? (
        <Reveal delay={180}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-300 text-pretty sm:text-lg">
            {intro}
          </p>
        </Reveal>
      ) : null}
    </header>
  );
}

/** Standard frame for inner pages: container, vertical rhythm, hairline-ruled content. */
export function PageShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Container className={cn("relative py-16 sm:py-24 lg:py-28", className)}>{children}</Container>
  );
}
