import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../app/AppLayout";
import { routes } from "../lib/routes";
import HomePage from "../pages/HomePage";
import Products from "../pages/ProductsPage";

import ProductDetails from "../pages/ProductDetailsPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../features/checkout/CheckoutPage";
import LoginPage from "../features/auth/LoginPage";
import { RequireAuth } from "../features/auth/RequireAuth";
const Orders = () => <div>Orders placeholder</div>;
const NotFound = () => <div>Not Found</div>;

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: routes.products, element: <Products /> },
      { path: routes.product(":id"), element: <ProductDetails /> },
      { path: routes.cart, element: <CartPage /> },
      { path: routes.checkout, element: (
        <RequireAuth>
          <CheckoutPage />
        </RequireAuth>
      ) },
      { path: routes.auth, element: <LoginPage /> },
      { path: routes.orders, element: (
        <RequireAuth>
          <Orders />
        </RequireAuth>
      ) },
      { path: "*", element: <NotFound /> }
    ]
  }
]);
