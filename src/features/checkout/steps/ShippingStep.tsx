import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shippingSchema, type ShippingForm } from "../schemas";
import { Button } from "../../../components/ui/Button";
import { useCheckoutStore } from "../../../store/checkout";

export function ShippingStep() {
  const setShipping = useCheckoutStore((s) => s.setShipping);
  const goTo = useCheckoutStore((s) => s.goTo);
  const { register, handleSubmit } = useForm<ShippingForm>({ resolver: zodResolver(shippingSchema), defaultValues: { method: "standard" } as ShippingForm });
  return (
    <form onSubmit={handleSubmit((data) => setShipping(data))} className="space-y-4">
      <label className="flex items-center gap-2">
        <input type="radio" value="standard" {...register("method")} />
        <span>Standard (3-5 days)</span>
      </label>
      <label className="flex items-center gap-2">
        <input type="radio" value="express" {...register("method")} />
        <span>Express (1-2 days)</span>
      </label>
      <div className="flex justify-between">
        <Button type="button" variant="ghost" onClick={() => goTo("address")}>Back</Button>
        <Button type="submit">Continue</Button>
      </div>
    </form>
  );
}


