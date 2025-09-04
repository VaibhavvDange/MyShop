import { Button } from "../../../components/ui/Button";
import { useCheckoutStore } from "../../../store/checkout";
import { useCartStore } from "../../../store/cart";

export function ConfirmationStep() {
  const resetCheckout = useCheckoutStore((s) => s.reset);
  const clearCart = useCartStore((s) => s.clear);
  return (
    <div className="text-center">
      <h2 className="text-xl font-semibold">Thank you for your order!</h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">A confirmation email will arrive shortly.</p>
      <div className="mt-6">
        <Button onClick={() => { resetCheckout(); clearCart(); window.location.href = "/"; }}>Continue shopping</Button>
      </div>
    </div>
  );
}


