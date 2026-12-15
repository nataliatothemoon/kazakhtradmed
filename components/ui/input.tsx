import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "cn";

const field =
  "w-full min-w-0 rounded-lg border border-input bg-ink-900 px-3.5 text-sm text-ivory-50 outline-none transition-colors duration-300 placeholder:text-ivory-500 hover:border-ivory-50/35 focus-visible:border-sage-300 focus-visible:ring-1 focus-visible:ring-sage-300/50 disabled:opacity-50";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn("h-11", field, className)}
      {...props}
    />
  );
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn("min-h-28 py-3", field, className)}
      {...props}
    />
  );
}

function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        data-slot="select"
        className={cn("h-11 appearance-none pr-10", field, className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        strokeWidth={1.25}
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-ivory-400"
      />
    </div>
  );
}

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("mono-label block text-ivory-400", className)}
      {...props}
    />
  );
}

export { Input, Textarea, Select, Label };
