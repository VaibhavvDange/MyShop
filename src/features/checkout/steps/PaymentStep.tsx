import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { paymentSchema, type PaymentForm } from "../schemas";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { useCheckoutStore } from "../../../store/checkout";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { toast } from "../../../lib/toast";

export function PaymentStep() {
  const setPayment = useCheckoutStore((s) => s.setPayment);
  const goTo = useCheckoutStore((s) => s.goTo);
  const { register, handleSubmit } = useForm<PaymentForm>({ resolver: zodResolver(paymentSchema) });
  const stripe = useStripe();
  const elements = useElements();
  return (
    <form
      onSubmit={handleSubmit(async (data) => {
        setPayment(data);
        if (!stripe || !elements) {
          toast("Stripe not initialized", { variant: "error" });
          return;
        }
        // Placeholder: normally fetch clientSecret from backend
        toast("Payment method captured (test mode)", { variant: "success" });
      })}
      className="space-y-4"
    >
      <Input label="Name on card" {...register("nameOnCard")} />
      <div className="rounded-md border p-3">
        <CardElement options={{ hidePostalCode: true }} />
      </div>
      <div className="flex justify-between">
        <Button type="button" variant="ghost" onClick={() => goTo("shipping")}>Back</Button>
        <Button type="submit">Continue</Button>
      </div>
    </form>
  );
}


