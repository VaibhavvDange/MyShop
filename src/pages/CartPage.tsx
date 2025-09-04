import { useCartStore, selectItemsArray, selectSubtotal, selectEstimatedShipping, selectEstimatedTax, selectTotal } from "../store/cart";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { formatCurrency } from "../lib/format";

export default function CartPage() {
  const itemsRecord = useCartStore((s) => s.items);
  const items = selectItemsArray({ items: itemsRecord, currency: "USD", couponCode: undefined });
  const currency = useCartStore((s) => s.currency);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clear = useCartStore((s) => s.clear);

  const subtotal = selectSubtotal({ items: itemsRecord, currency, couponCode: undefined });
  const shipping = selectEstimatedShipping({ items: itemsRecord, currency, couponCode: undefined });
  const tax = selectEstimatedTax({ items: itemsRecord, currency, couponCode: undefined });
  const total = selectTotal({ items: itemsRecord, currency, couponCode: undefined });

  if (items.length === 0) {
    return <div>Your cart is empty.</div>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="md:col-span-2 space-y-4">
        {items.map((item) => (
          <Card key={item.productId} className="overflow-hidden">
            <CardContent className="flex gap-4 p-4">
              <img src={item.image} alt={item.title} className="h-24 w-24 object-contain" />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-zinc-600 dark:text-zinc-300">{formatCurrency(item.price, currency)}</div>
                  </div>
                  <Button variant="ghost" aria-label={`Remove ${item.title}`} onClick={() => removeItem(item.productId)}>
                    Remove
                  </Button>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <Input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.productId, Math.max(1, Number(e.target.value || 1)))}
                    className="w-20"
                    aria-label={`Quantity for ${item.title}`}
                  />
                  <div className="ml-auto font-semibold">
                    {formatCurrency(item.price * item.quantity, currency)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Row label="Subtotal" value={formatCurrency(subtotal, currency)} />
            <Row label="Shipping" value={formatCurrency(shipping, currency)} />
            <Row label="Estimated tax" value={formatCurrency(tax, currency)} />
            <div className="border-t pt-2 flex items-center justify-between font-semibold">
              <span>Total</span>
              <span>{formatCurrency(total, currency)}</span>
            </div>
            <Button className="w-full">Checkout</Button>
            <Button variant="ghost" className="w-full" onClick={() => clear()}>Clear cart</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}


