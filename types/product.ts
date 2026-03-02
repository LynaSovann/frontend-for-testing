export interface Product {
  productId: string;
  productName: string;
  description: string;
  imageUrl: string;
}

export type CreateProductInput = Omit<Product, "id">;
export type UpdateProductInput = Partial<CreateProductInput>;
