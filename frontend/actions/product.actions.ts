"use server";

import { requireSession } from "@/lib/auth/require-session";
import { ApiError } from "@/lib/api/api-error";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/lib/api/products";

import type { CreateProductInput, UpdateProductInput } from "@/types/product";

async function execute<T>(operation: () => Promise<T>) {
  try {
    return {
      success: true as const,
      data: await operation(),
    };
  } catch (error) {
    return {
      success: false as const,
      message:
        error instanceof ApiError && error.statusCode < 500
          ? error.message
          : "Product operation failed",
    };
  }
}

async function getContext(tenantId: string) {
  const { accessToken } = await requireSession();

  return {
    token: accessToken,
    tenantId,
  };
}

export async function getProductsAction(
  tenantId: string,
  page = 1,
  limit = 20,
) {
  const context = await getContext(tenantId);

  return execute(() => getProducts(context, page, limit));
}

export async function createProductAction(
  tenantId: string,
  input: CreateProductInput,
) {
  const context = await getContext(tenantId);

  return execute(() => createProduct(context, input));
}

export async function updateProductAction(
  tenantId: string,
  id: string,
  input: UpdateProductInput,
) {
  const context = await getContext(tenantId);

  return execute(() => updateProduct(context, id, input));
}

export async function deleteProductAction(tenantId: string, id: string) {
  const context = await getContext(tenantId);

  return execute(async () => {
    await deleteProduct(context, id);
    return null;
  });
}
