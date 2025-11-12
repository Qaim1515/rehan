"use client";
import { useState } from "react";
import { products } from "../../lib/products";


import { CartItem } from "../../lib/types";



export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([
    { product: products[0], quantity: 1 },
  ]);

  const updateQuantity = (id: number, qty: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === id ? { ...item, quantity: qty } : item
      )
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.product.id}
              className="flex items-center justify-between bg-white shadow rounded-lg p-4"
            >
              <div>
                <h2 className="font-semibold">{item.product.title}</h2>
                <p className="text-gray-600">${item.product.price}</p>
              </div>
              <input
                type="number"
                value={item.quantity}
                min={1}
                onChange={(e) =>
                  updateQuantity(item.product.id, Number(e.target.value))
                }
                className="w-16 border rounded px-2 py-1"
              />
            </div>
          ))}
          <div className="text-right font-bold text-xl">
            Total: ${total.toFixed(2)}
          </div>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
