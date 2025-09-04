export const routes = {
  home: "/",
  products: "/products",
  product: (id: string | number) => `/products/${id}`,
  cart: "/cart",
  checkout: "/checkout",
  auth: "/auth",
  orders: "/orders",
} as const
