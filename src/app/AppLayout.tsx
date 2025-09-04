import { NavLink, Outlet } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { useCartStore } from "../store/cart";
import { useTheme } from "../context/ThemeContext";

export default function AppLayout() {
  const { theme, toggleTheme } = useTheme();
  const itemCount = useCartStore((s) =>
    Object.values(s.items).reduce((acc, it) => acc + it.quantity, 0)
  );

  // pick background based on theme
  return (
    <div className="min-h-screen flex flex-col">
      <header
        className="sticky top-0 border-b border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 bg-cover bg-center"
        // style={{ backgroundImage }}
      >
        <nav className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-6">
          <img src="/logo-myshop.webp" alt="MyShop" className="w-10 h-10" />
          <NavLink to="/" className="font-semibold">
            MyShop
          </NavLink>
          <div className="ml-auto flex items-center gap-4">
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/cart" className="inline-flex items-center gap-1">
              Cart
              {itemCount > 0 && <Badge>{itemCount}</Badge>}
            </NavLink>

            {/* Theme toggle */}
            <Button variant="ghost" onClick={toggleTheme}>
              {theme === "dark" ? "Light" : "Dark"}
            </Button>
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-full mx-auto w-full px-4 py-6 text-zinc-900 dark:text-zinc-100">
        <Outlet />
      </main>

      <footer className="border-t py-6 text-center text-sm">
        © 2025 MyShop
      </footer>
    </div>
  );
}




// import { NavLink, Outlet } from "react-router-dom";
// import { Button } from "../components/ui/Button";
// import { Badge } from "../components/ui/Badge";
// import { useCartStore } from "../store/cart";
// import { useTheme } from "../context/ThemeContext";


// export default function AppLayout() {
//   const { theme, toggleTheme } = useTheme();
//   const itemCount = useCartStore((s) =>
//     Object.values(s.items).reduce((acc, it) => acc + it.quantity, 0)
//   );
//   // const backgroundImage = theme === "dark" ? "bg-zinc-900" : "bg-white"; // image path in public folder will be /background.jpg

//   return (
//     <div className="min-h-screen flex flex-col">
// <header className={`sticky top-0 bg-cover bg-center border-b border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100`}>
//   <nav className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-6">
//           <img src="/logo-myshop.webp" alt="MyShop" className="w-10 h-10" />
//           <NavLink to="/" className="font-semibold">
//             MyShop
//           </NavLink>
//           <div className="ml-auto flex items-center gap-4">
//             <NavLink to="/products">Products</NavLink>
//             <NavLink to="/cart" className="inline-flex items-center gap-1">
//               Cart
//               {itemCount > 0 && <Badge>{itemCount}</Badge>}
//             </NavLink>

//             {/* Use theme context */}
//             <Button variant="ghost" onClick={toggleTheme}>
//               {theme === "dark" ? "Light" : "Dark"}
//             </Button>
//           </div>
//         </nav>
//       </header>
//       <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6 text-zinc-900 dark:text-zinc-100">
//         <Outlet />
//       </main>
//       <footer className="border-t py-6 text-center text-sm">
//         © 2025 Shop POC
//       </footer>
//     </div>
//   );
// }
