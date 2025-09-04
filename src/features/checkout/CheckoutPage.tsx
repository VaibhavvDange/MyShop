import { useCheckoutStore } from "../../store/checkout";
import { AddressStep } from "./steps/AddressStep";
import { ShippingStep } from "./steps/ShippingStep";
import { PaymentStep } from "./steps/PaymentStep";
import { ReviewStep } from "./steps/ReviewStep";
import { ConfirmationStep } from "./steps/ConfirmationStep";

export default function CheckoutPage() {
  const step = useCheckoutStore((s) => s.step);
  return (
    <div className="mx-auto max-w-3xl">
      <Progress step={step} />
      <div className="mt-6">
        {step === "address" && <AddressStep />}
        {step === "shipping" && <ShippingStep />}
        {step === "payment" && <PaymentStep />}
        {step === "review" && <ReviewStep />}
        {step === "confirmation" && <ConfirmationStep />}
      </div>
    </div>
  );
}

function Progress({ step }: { step: "address" | "shipping" | "payment" | "review" | "confirmation" }) {
  const steps: { key: typeof step; label: string }[] = [
    { key: "address", label: "Address" },
    { key: "shipping", label: "Shipping" },
    { key: "payment", label: "Payment" },
    { key: "review", label: "Review" },
    { key: "confirmation", label: "Done" },
  ];
  const idx = steps.findIndex((s) => s.key === step);
  return (
    <ol className="grid grid-cols-5 gap-2 text-xs">
      {steps.map((s, i) => (
        <li key={s.key} className={`rounded-md border px-2 py-1 text-center ${i <= idx ? "bg-zinc-900 text-white dark:bg-white dark:text-black" : "bg-white dark:bg-zinc-900"}`}>
          {s.label}
        </li>
      ))}
    </ol>
  );
}


