import Link from 'next/link';
import { Reveal } from '@/components/visual/Reveal';
import { ProductList } from '@/components/sections/ProductList';

export function Products() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-muted-foreground">Products</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Products from Axiom Group.</h2>
          </div>
          <Link href="/products" className="text-sm font-medium text-[#12315c]">
            See the products
          </Link>
        </div>
        <Reveal from="rise" className="mt-10">
          <ProductList mode="index" />
        </Reveal>
      </div>
    </section>
  );
}

