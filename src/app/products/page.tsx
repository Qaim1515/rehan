// rehan/src/app/products/page.tsx
import { products } from "../../lib/products";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">All Products</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
