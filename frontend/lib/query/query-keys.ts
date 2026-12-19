export const queryKeys = {
  tenants: {
    all: ["tenants"] as const,
    mine: () => ["tenants", "mine"] as const,
  },

  products: {
    all: (tenantId: string) => ["products", tenantId] as const,

    list: (tenantId: string, page: number, limit: number) =>
      ["products", tenantId, "list", { page, limit }] as const,

    detail: (tenantId: string, productId: string) =>
      ["products", tenantId, "detail", productId] as const,
  },
};
