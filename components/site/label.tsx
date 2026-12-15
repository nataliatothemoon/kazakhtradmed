import type { ElementType, ReactNode } from "react";
import { cn } from "cn";

/** Monospaced technical label / metadata. */
export function Eyebrow({
  children,
  as: Tag = "span",
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  return <Tag className={cn("mono-label text-ivory-400", className)}>{children}</Tag>;
}
