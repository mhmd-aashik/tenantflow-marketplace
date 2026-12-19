import "server-only";

import { api } from "./client";

import type {
  MarketplaceProduct,
  MarketplaceQuery,
  MarketplaceResponse,
} from "@/types/marketplace";

function buildQuery(query: MarketplaceQuery): string {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  }

  const result = params.toString();

  return result ? `?${result}` : "";
}

export function getMarketplaceProducts(
  query: MarketplaceQuery = {},
): Promise<MarketplaceResponse> {
  return api<MarketplaceResponse>(`/marketplace/products${buildQuery(query)}`);
}

export function getMarketplaceProduct(id: string): Promise<MarketplaceProduct> {
  return api<MarketplaceProduct>(
    `/marketplace/products/${encodeURIComponent(id)}`,
  );
}

export function getShopProducts(
  slug: string,
  query: MarketplaceQuery = {},
): Promise<MarketplaceResponse> {
  return api<MarketplaceResponse>(
    `/marketplace/shops/${encodeURIComponent(slug)}/products${buildQuery(query)}`,
  );
}
