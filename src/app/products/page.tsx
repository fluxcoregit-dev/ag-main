import type { Metadata } from 'next';
import { ProductList } from '@/components/sections/ProductList';

export const metadata: Metadata = {
  title: 'Products | Axiom Group',
  description:
    'Field Ledger and Quick Commerce, the products held by Axiom Group. What each venture is, who it serves, and where to open it.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16">
      <p className="text-sm font-medium text-muted-foreground">Products</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">The ventures Axiom holds.</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
        Each product keeps its own site or app. This page records what the venture is, who uses it, and where to open it.
      </p>
      <div className="mt-12">
        <ProductList />
      </div>
    </div>
  );
}
