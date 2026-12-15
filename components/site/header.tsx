"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/site/container";
import { Mark, Wordmark } from "@/components/site/logo";
import { nav, site } from "@/lib/site";
import { cn } from "cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="mono-label fixed top-4 left-4 z-90 -translate-y-24 bg-ivory-50 px-4 py-3 text-ink-950 transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b hairline bg-ink-950/80 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between">
          <Link
            href="/"
            onClick={close}
            aria-label={`${site.name}, ${site.tagline}, home`}
            className="flex items-center gap-3 text-ivory-50"
          >
            <Mark />
            <span className="flex flex-col leading-none sm:flex-row sm:items-baseline sm:gap-5">
              <Wordmark />
              <span className="mono-label mt-1.5 hidden text-ivory-400 sm:mt-0 xl:inline">
                {site.tagline}
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className={cn(
                      "mono-label border-b border-transparent pb-1 transition-colors duration-300 hover:text-ivory-50",
                      isCurrent(item.href)
                        ? "border-sage-400/70 text-ivory-50"
                        : "text-ivory-300",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 grid size-11 place-items-center text-ivory-50 lg:hidden"
          >
            {open ? (
              <X className="size-5" strokeWidth={1.25} />
            ) : (
              <Menu className="size-5" strokeWidth={1.25} />
            )}
          </button>
        </Container>
      </header>

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-ink-950/98 pt-16 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-352 px-5 pt-8 pb-12 sm:px-8">
          <ul className="divide-y divide-ivory-50/10 border-y hairline">
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="flex items-baseline gap-5 py-5 text-ivory-50"
                >
                  <span className="mono-label text-sage-400">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-3xl font-light tracking-tight">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mono-label mt-8 text-ivory-400">{site.tagline}</p>
        </nav>
      </div>
    </>
  );
}
