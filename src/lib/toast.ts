export type Toast = {
  id: string;
  message: string;
  variant?: "default" | "success" | "error";
  duration?: number;
};

type Subscriber = (toast: Toast) => void | (() => void);

class ToastBus {
  private subscribers: Set<Subscriber> = new Set();

  subscribe(fn: Subscriber) {
    this.subscribers.add(fn);
    return () => {
      this.subscribers.delete(fn);
    };
  }

  show(toast: Omit<Toast, "id">) {
    const t: Toast = { id: Math.random().toString(36).slice(2), variant: "default", duration: 3000, ...toast };
    for (const sub of Array.from(this.subscribers)) sub(t);
  }
}

export const toastBus = new ToastBus();

export function toast(message: string, opts?: Omit<Toast, "id" | "message">) {
  toastBus.show({ message, ...opts });
}


