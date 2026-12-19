"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query/query-keys";

import {
  getProductsAction,
  createProductAction,
  updateProductAction,
  deleteProductAction,
} from "@/actions/product.actions";

import type { CreateProductInput, UpdateProductInput } from "@/types/product";

function unwrap<T>(
  result: { success: true; data: T } | { success: false; message: string },
): T {
  if (!result.success) {
    throw new Error(result.message);
  }

  return result.data;
}

export function useProducts(tenantId: string, page = 1, limit = 20) {
  return useQuery({
    queryKey: queryKeys.products.list(tenantId, page, limit),
    queryFn: async () => unwrap(await getProductsAction(tenantId, page, limit)),
  });
}

export function useProductMutations(tenantId: string) {
  const queryClient = useQueryClient();

  const invalidate = () =>
    queryClient.invalidateQueries({
      queryKey: queryKeys.products.all(tenantId),
    });

  const create = useMutation({
    mutationFn: async (input: CreateProductInput) =>
      unwrap(await createProductAction(tenantId, input)),
    onSuccess: invalidate,
  });

  const update = useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: string;
      input: UpdateProductInput;
    }) => unwrap(await updateProductAction(tenantId, id, input)),
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: async (id: string) =>
      unwrap(await deleteProductAction(tenantId, id)),
    onSuccess: invalidate,
  });

  return { create, update, remove };
}
