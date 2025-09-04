import { z } from "zod";

export const addressSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email(),
  phone: z.string().min(7),
  line1: z.string().min(3),
  line2: z.string().optional(),
  city: z.string().min(2),
  state: z.string().min(2),
  postalCode: z.string().min(3),
  country: z.string().min(2),
});

export const shippingSchema = z.object({
  method: z.enum(["standard", "express"]),
});

export const paymentSchema = z.object({
  nameOnCard: z.string().min(2),
});

export type AddressForm = z.infer<typeof addressSchema>;
export type ShippingForm = z.infer<typeof shippingSchema>;
export type PaymentForm = z.infer<typeof paymentSchema>;


