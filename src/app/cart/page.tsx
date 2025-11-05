"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { items, subtotal, removeItem, updateQuantity } = useCart();

  if (items.length === 0) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-neutral-600">Browse products and add to your cart.</p>
        <Link href="/" className="btn mt-6 inline-block">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <ul className="divide-y">
          {items.map(item => (
            <li key={`${item.productId}-${item.size ?? 'na'}`} className="py-6">
              <div className="flex gap-4">
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex flex-1 justify-between">
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    {item.size && <p className="text-sm text-neutral-600">Size: {item.size}</p>}
                    <p className="mt-2 font-semibold">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <label className="block text-sm">Qty</label>
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={e => updateQuantity(item.productId, item.size, Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-20 rounded border px-2 py-1"
                    />
                    <button
                      onClick={() => removeItem(item.productId, item.size)}
                      className="mt-3 text-sm text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <aside className="card p-6 h-max">
        <h2 className="text-lg font-semibold">Order Summary</h2>
        <div className="mt-4 flex justify-between text-sm">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <p className="mt-1 text-xs text-neutral-500">Shipping and taxes calculated at checkout.</p>
        <Link href="/checkout" className="btn mt-6 w-full text-center">Checkout</Link>
      </aside>
    </div>
  );
}
