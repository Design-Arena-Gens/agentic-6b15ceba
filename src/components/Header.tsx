"use client";

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export function Header() {
  const { totalQuantity } = useCart();

  return (
    <header className="border-b bg-white">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-semibold">Agentic Clothing</Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/cart" className="relative hover:underline">
            Cart
            {totalQuantity > 0 && (
              <span className="absolute -right-3 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-xs text-white">
                {totalQuantity}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
