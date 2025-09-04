import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { useState } from "react";
import { Toaster } from "../components/ui/Toaster";
import { StripeElementsProvider } from "../features/payments/StripeElements";

export function AppProviders({ children }: PropsWithChildren) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <StripeElementsProvider>
        {children}
      </StripeElementsProvider>
      <Toaster />
    </QueryClientProvider>
  );
}


