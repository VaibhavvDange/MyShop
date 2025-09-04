import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { AddressForm, ShippingForm, PaymentForm } from "../features/checkout/schemas";

export type CheckoutStep = "address" | "shipping" | "payment" | "review" | "confirmation";

type CheckoutState = {
  step: CheckoutStep;
  address?: AddressForm;
  shipping?: ShippingForm;
  payment?: PaymentForm;
};

type CheckoutActions = {
  setAddress: (data: AddressForm) => void;
  setShipping: (data: ShippingForm) => void;
  setPayment: (data: PaymentForm) => void;
  goTo: (step: CheckoutStep) => void;
  reset: () => void;
};

const initialState: CheckoutState = {
  step: "address",
};

export const useCheckoutStore = create<CheckoutState & CheckoutActions>()(
  persist(
    (set) => ({
      ...initialState,
      setAddress: (data) => set({ address: data, step: "shipping" }),
      setShipping: (data) => set({ shipping: data, step: "payment" }),
      setPayment: (data) => set({ payment: data, step: "review" }),
      goTo: (step) => set({ step }),
      reset: () => set({ ...initialState }),
    }),
    {
      name: "checkout-store",
      storage: createJSONStorage(() => sessionStorage),
      version: 1,
    }
  )
);


