import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { Button } from "./ui/Button";
import { Link } from "react-router-dom";
import type { Product } from "../lib/api";
import { routes } from "../lib/routes";
import { formatCurrency } from "../lib/format";
import { useCartStore } from "../store/cart";

type Props = { product: Product };

export function ProductCard({ product }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  return (
    <Card className="group flex flex-col overflow-hidden">
      <CardHeader>
        <CardTitle className="line-clamp-2 min-h-[3.25rem]" title={product.title}>
          {product.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <Link to={routes.product(product.id)} className="block">
          <img
            src={product.image}
            alt={product.title}
            className="mx-auto h-48 w-full object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </Link>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-base font-semibold">{formatCurrency(product.price)}</div>
          <Button className="max-w-[200px]" onClick={() => addItem(product)} aria-label={`Add ${product.title} to cart`}>
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}


