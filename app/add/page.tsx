import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductForm } from '@/components/products/ProductForm';

export const metadata = {
  title: 'Add Product',
  description: 'Add a new product to the catalog',
};

export default function AddProductPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/" className="inline-block mb-6">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Add New Product
          </h1>
          <p className="text-muted-foreground mt-1">
            Create a new product and add it to your catalog
          </p>
        </div>

        <ProductForm />
      </div>
    </main>
  );
}
