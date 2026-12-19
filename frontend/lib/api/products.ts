import "server-only";

import { api } from "./client";

import type {
  Product,
  ProductResponse,
  CreateProductInput,
  UpdateProductInput,
} from "@/types/product";

interface ProductContext {
  token: string;
  tenantId: string;
}

export function getProducts(context: ProductContext, page = 1, limit = 20) {
  return api<ProductResponse>(`/products?page=${page}&limit=${limit}`, context);
}

export function createProduct(
  context: ProductContext,
  input: CreateProductInput,
) {
  return api<Product>("/products", {
    ...context,
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateProduct(
  context: ProductContext,
  id: string,
  input: UpdateProductInput,
) {
  return api<Product>(`/products/${encodeURIComponent(id)}`, {
    ...context,
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export function deleteProduct(context: ProductContext, id: string) {
  return api<void>(`/products/${encodeURIComponent(id)}`, {
    ...context,
    method: "DELETE",
  });
}
