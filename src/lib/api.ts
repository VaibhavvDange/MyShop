import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL ?? "https://fakestoreapi.com";

export const http = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: { rate: number; count: number };
};

export async function fetchProducts(): Promise<Product[]> {
  const { data } = await http.get<Product[]>("/products");
  return data;
}

export async function fetchProductById(id: number | string): Promise<Product> {
  const { data } = await http.get<Product>(`/products/${id}`);
  return data;
}


