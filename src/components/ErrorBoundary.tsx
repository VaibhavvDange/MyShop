import { Component, type ReactNode } from "react";
import { Button } from "./ui/Button";

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: unknown) {
    console.error("Unhandled error:", error);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-md rounded-lg border p-6 text-center">
          <h2 className="mb-2 text-lg font-semibold">Something went wrong</h2>
          <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-300">Please refresh the page and try again.</p>
          <Button onClick={() => (window.location.href = "/")}>Go home</Button>
        </div>
      );
    }
    return this.props.children;
  }
}


