const HomePage  = () => {
    return (
      <div className="text-center space-y-12">
        {/* Hero section */}
        <section className="py-16">
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 dark:text-zinc-100">
            Welcome to MyShop
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Your one-stop destination for trendy products at the best prices.
          </p>
          <div className="mt-6">
            <a
              href="/products"
              className="px-6 py-3 rounded-2xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium hover:opacity-90"
            >
              Shop Now
            </a>
          </div>
        </section>
  
        {/* Features section */}
        <section className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-sm">
            <h3 className="text-xl font-semibold">Quality Products</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Handpicked items with guaranteed quality.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-sm">
            <h3 className="text-xl font-semibold">Fast Delivery</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Get your order delivered quickly and reliably.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-sm">
            <h3 className="text-xl font-semibold">Secure Checkout</h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Safe and easy payment options for peace of mind.
            </p>
          </div>
        </section>
      </div>
    );
  };
  
export default HomePage;