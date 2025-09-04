import type { PropsWithChildren, HTMLAttributes } from "react";

export function Card({ className = "", ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={`rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${className}`}
      {...props}
    />
  );
}

export function CardHeader({ className = "", ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return <div className={`mb-2 flex items-start justify-between ${className}`} {...props} />;
}

export function CardTitle({ className = "", ...props }: PropsWithChildren<HTMLAttributes<HTMLHeadingElement>>) {
  return <h3 className={`text-base font-semibold ${className}`} {...props} />;
}

export function CardContent({ className = "", ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return <div className={`text-sm text-zinc-700 dark:text-zinc-300 ${className}`} {...props} />;
}


