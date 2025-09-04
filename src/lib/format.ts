export function formatCurrency(amount: number, currency: string = "USD", locale: string = undefined as unknown as string) {
  try {
    return new Intl.NumberFormat(locale || undefined, { style: "currency", currency }).format(amount);
  } catch {
    return `$${amount.toFixed(2)}`;
  }
}


