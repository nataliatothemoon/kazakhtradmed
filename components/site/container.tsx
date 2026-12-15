import type { ElementType, ReactNode } from "react";
import { cn } from "cn";

export function Container({
  children,
  as: Tag = "div",
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-352 px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </Tag>
  );
}
