"use client";

import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/lib/products';
import { useState } from 'react';

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState<string | undefined>(product.sizes?.[0]);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem({ productId: product.id, name: product.name, price: product.price, image: product.image, size }, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="relative h-96 w-full overflow-hidden rounded-lg">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div>
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <p className="mt-2 text-lg font-medium">${product.price.toFixed(2)}</p>
        <p className="mt-4 text-neutral-700">{product.description}</p>

        {product.sizes && (
          <div className="mt-6">
            <label className="block text-sm font-medium">Size</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map(s => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`rounded-md border px-3 py-1 text-sm ${size === s ? 'border-black bg-black text-white' : 'hover:bg-neutral-50'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center gap-3">
          <button onClick={handleAdd} className="btn">Add to cart</button>
          {added && <span className="text-sm text-green-600">Added!</span>}
        </div>
      </div>
    </div>
  );
}
