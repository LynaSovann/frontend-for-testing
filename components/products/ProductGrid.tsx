"use client";

import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  onProductDeleted?: () => void;
}

export function ProductGrid({ products, onProductDeleted }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground">
            No products found
          </h3>
          <p className="text-muted-foreground mt-1">
            Get started by adding your first product.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.productId}
          product={product}
          onDelete={onProductDeleted}
        />
      ))}
    </div>
  );
}
