import { products } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';

export default function HomePage() {
  return (
    <div>
      <section className="mb-8">
        <h1 className="text-2xl font-semibold">New Arrivals</h1>
        <p className="text-neutral-600">Discover our latest styles and essentials.</p>
      </section>

      <section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
