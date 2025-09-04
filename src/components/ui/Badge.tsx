import type { HTMLAttributes, PropsWithChildren } from "react";

export function Badge({ className = "", ...props }: PropsWithChildren<HTMLAttributes<HTMLSpanElement>>) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100 ${className}`}
      {...props}
    />
  );
}


