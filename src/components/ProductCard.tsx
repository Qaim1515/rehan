import Link from "next/link";
import { Product } from "@/lib/types"; 

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg text-purple-600">{product.title}</h3>

        <p className="text-red-600">${product.price}</p>
        <Link
          href={`/products/${product.id}`}
          className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          View
        </Link>
      </div>
    </div>
  );
}
