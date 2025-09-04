import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import type { PropsWithChildren } from "react";

const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string | undefined;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

export function StripeElementsProvider({ children }: PropsWithChildren) {
  if (!stripePromise) return <>{children}</>; // fallback if key missing
  return <Elements stripe={stripePromise}>{children}</Elements>;
}


