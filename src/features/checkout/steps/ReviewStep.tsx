import { Button } from "../../../components/ui/Button";
import { useCheckoutStore } from "../../../store/checkout";
import { useCartStore, selectItemsArray, selectSubtotal, selectEstimatedShipping, selectEstimatedTax, selectTotal } from "../../../store/cart";
import { formatCurrency } from "../../../lib/format";

export function ReviewStep() {
  const goTo = useCheckoutStore((s) => s.goTo);
  const itemsRecord = useCartStore((s) => s.items);
  const currency = useCartStore((s) => s.currency);
  const items = selectItemsArray({ items: itemsRecord, currency, couponCode: undefined });
  const subtotal = selectSubtotal({ items: itemsRecord, currency, couponCode: undefined });
  const shipping = selectEstimatedShipping({ items: itemsRecord, currency, couponCode: undefined });
  const tax = selectEstimatedTax({ items: itemsRecord, currency, couponCode: undefined });
  const total = selectTotal({ items: itemsRecord, currency, couponCode: undefined });

  return (
    <div className="space-y-4">
      <ul className="divide-y rounded-md border">
        {items.map((it) => (
          <li key={it.productId} className="flex items-center gap-4 p-3">
            <img src={it.image} alt="" className="h-16 w-16 object-contain" />
            <div className="flex-1">
              <div className="font-medium">{it.title}</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">Qty {it.quantity}</div>
            </div>
            <div className="font-medium">{formatCurrency(it.price * it.quantity, currency)}</div>
          </li>
        ))}
      </ul>
      <div className="rounded-md border p-4 text-sm">
        <Row label="Subtotal" value={formatCurrency(subtotal, currency)} />
        <Row label="Shipping" value={formatCurrency(shipping, currency)} />
        <Row label="Estimated tax" value={formatCurrency(tax, currency)} />
        <div className="mt-2 flex items-center justify-between border-t pt-2 font-semibold">
          <span>Total</span>
          <span>{formatCurrency(total, currency)}</span>
        </div>
      </div>
      <div className="flex justify-between">
        <Button variant="ghost" onClick={() => goTo("payment")}>Back</Button>
        <Button onClick={() => goTo("confirmation")}>Place order</Button>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}


