import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label?: string };

export function Input({ label, className = "", id, ...props }: Props) {
  const inputEl = (
    <input
      id={id}
      className={`w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none ring-offset-2 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 ${className}`}
      {...props}
    />
  );
  if (!label) return inputEl;
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-zinc-700 dark:text-zinc-300">{label}</span>
      {inputEl}
    </label>
  );
}


