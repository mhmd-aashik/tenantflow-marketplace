import type { PaginatedResponse } from "@/types/api";

export interface Product {
  id: string;
  tenantId: string;
  name: string;
  description: string | null;
  priceMinor: number;
  currency: string;
  stock: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductInput {
  name: string;
  description?: string;
  priceMinor: number;
  stock: number;
  isPublished?: boolean;
}

export type UpdateProductInput = Partial<CreateProductInput>;

export type ProductResponse = PaginatedResponse<Product>;
