import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addressSchema, type AddressForm } from "../schemas";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { useCheckoutStore } from "../../../store/checkout";

export function AddressStep() {
  const setAddress = useCheckoutStore((s) => s.setAddress);
  const { register, handleSubmit, formState: { errors } } = useForm<AddressForm>({ resolver: zodResolver(addressSchema) });

  return (
    <form onSubmit={handleSubmit((data) => setAddress(data))} className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Input label="First name" {...register("firstName")} />
      <Input label="Last name" {...register("lastName")} />
      <Input label="Email" type="email" {...register("email")} className="md:col-span-2" />
      <Input label="Phone" {...register("phone")} className="md:col-span-2" />
      <Input label="Address line 1" {...register("line1")} className="md:col-span-2" />
      <Input label="Address line 2" {...register("line2")} className="md:col-span-2" />
      <Input label="City" {...register("city")} />
      <Input label="State" {...register("state")} />
      <Input label="Postal code" {...register("postalCode")} />
      <Input label="Country" {...register("country")} />
      <div className="md:col-span-2 flex justify-end">
        <Button type="submit">Continue</Button>
      </div>
      {Object.values(errors).length > 0 && (
        <div className="md:col-span-2 text-sm text-red-600">Please fix the highlighted errors.</div>
      )}
    </form>
  );
}


