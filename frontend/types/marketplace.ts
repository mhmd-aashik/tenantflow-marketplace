import type { PaginatedResponse, PaginationQuery } from "./api";

export interface MarketplaceShop {
  name: string;
  slug: string;
}

export interface MarketplaceProduct {
  id: string;
  name: string;
  description: string | null;
  priceMinor: number;
  currency: string;
  inStock: boolean;
  shop: MarketplaceShop;
}

export type MarketplaceSort =
  | "newest"
  | "price_asc"
  | "price_desc"
  | "name_asc";

export interface MarketplaceQuery extends PaginationQuery {
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort?: MarketplaceSort;
}

export type MarketplaceResponse = PaginatedResponse<MarketplaceProduct>;
