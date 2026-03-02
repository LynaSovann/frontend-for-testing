export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export type CreateProductInput = Omit<Product, 'id'>;
export type UpdateProductInput = Partial<CreateProductInput>;
