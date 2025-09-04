import { useEffect, useState } from "react";
import { toastBus, type Toast } from "../../lib/toast";

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const unsubscribe = toastBus.subscribe((t) => {
      setToasts((prev) => [...prev, t]);
      const id = t.id;
      const timeout = setTimeout(() => {
        setToasts((prev) => prev.filter((x) => x.id !== id));
      }, t.duration ?? 3000);
      return () => clearTimeout(timeout);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 mx-auto flex w-full max-w-md flex-col gap-2 px-4">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`rounded-md border px-4 py-3 text-sm shadow-md backdrop-blur ${
            t.variant === "error"
              ? "border-red-300 bg-red-50 text-red-800 dark:border-red-700 dark:bg-red-900/40 dark:text-red-100"
              : t.variant === "success"
              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-100"
              : "border-zinc-300 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}


