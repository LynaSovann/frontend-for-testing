export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export const API_ENDPOINTS = {
  PRODUCTS: `${API_URL}/api/products`,
  PRODUCT_BY_ID: (id: string) => `${API_URL}/api/products/${id}`,
};
