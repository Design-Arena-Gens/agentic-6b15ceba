import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/products';

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card overflow-hidden">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative h-64 w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            priority={false}
          />
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="text-lg font-medium">{product.name}</h3>
        </Link>
        <p className="mt-1 text-sm text-neutral-600">{product.category}</p>
        <p className="mt-2 font-semibold">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}
