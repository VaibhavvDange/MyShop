import { useQuery } from "@tanstack/react-query";
import { fetchProducts, type Product } from "../lib/api";
import { ProductCard } from "../components/ProductCard";

export default function ProductsPage() {
  const { data, isLoading, isError } = useQuery({ queryKey: ["products"], queryFn: fetchProducts });
  if (isLoading) return <div>Loading products...</div>;
  if (isError) return <div>Failed to load products.</div>;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {data!.map((p: Product) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}


