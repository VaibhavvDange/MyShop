import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../lib/api";
import { Button } from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";
import { useCartStore } from "../store/cart";
import { formatCurrency } from "../lib/format";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { data, isLoading, isError } = useQuery({ queryKey: ["product", id], queryFn: () => fetchProductById(id!) });
  const addItem = useCartStore((s) => s.addItem);

  if (isLoading) return <div>Loading product...</div>;
  if (isError || !data) return <div>Failed to load product.</div>;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardContent>
          <img src={data.image} alt={data.title} className="mx-auto h-80 object-contain" />
        </CardContent>
      </Card>
      <div>
        <h1 className="text-2xl font-semibold">{data.title}</h1>
        <div className="mt-2 text-lg">{formatCurrency(data.price)}</div>
        <p className="mt-4 text-zinc-900 dark:text-zinc-100">{data.description}</p>
        <div className="mt-6">
          <Button onClick={() => addItem(data)}>Add to cart</Button>
        </div>
      </div>
    </div>
  );
}


