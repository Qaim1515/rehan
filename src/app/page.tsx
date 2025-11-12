import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-2xl shadow-lg mb-12">
        <h1 className="text-4xl font-bold mb-5">
          Welcome to Malik,s Shop
        </h1>
        <p className="mb-6 text-lg">Shop the products as you wish!</p>

        <Link
          href="/products"
          className="inline-block bg-white text-green-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-green-100 transition"
        >
          Shop Now
        </Link>
      </section>

      {/* Featured Products */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Featured Products
        </h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {products
            .filter((p) => p.featured || p.id <= 6)
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>

      </section>
    </div>
  );
}
