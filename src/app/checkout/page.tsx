"use client";

import { useCart } from '@/context/CartContext';
import { useState } from 'react';

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const payload = {
      customer: {
        name: formData.get('name'),
        email: formData.get('email'),
        address: formData.get('address'),
      },
      items,
      total: subtotal,
    };
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Checkout failed');
      const data = await res.json();
      setOrderId(data.orderId);
      clear();
    } catch (err: any) {
      setError(err.message ?? 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  if (orderId) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Thank you for your order!</h1>
        <p className="mt-2">Your confirmation number is <span className="font-mono">{orderId}</span>.</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-neutral-600">Add items to proceed to checkout.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-2">
        <h1 className="text-xl font-semibold">Checkout</h1>
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input name="name" required className="mt-1 w-full rounded border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input name="email" type="email" required className="mt-1 w-full rounded border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Address</label>
          <textarea name="address" required rows={4} className="mt-1 w-full rounded border px-3 py-2" />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="btn">{loading ? 'Processing...' : 'Place order'}</button>
      </form>

      <aside className="card h-max p-6">
        <h2 className="text-lg font-semibold">Order Summary</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {items.map(it => (
            <li key={`${it.productId}-${it.size ?? 'na'}`} className="flex justify-between">
              <span>
                {it.name}
                {it.size ? ` (${it.size})` : ''} 
                x {it.quantity}
              </span>
              <span>${(it.price * it.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between font-medium">
          <span>Total</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
      </aside>
    </div>
  );
}
