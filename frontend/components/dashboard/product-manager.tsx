"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useProducts, useProductMutations } from "@/hooks/use-products";

import type { Product } from "@/types/product";
import type { TenantRole } from "@/types/tenant";

const initialForm = {
  name: "",
  description: "",
  price: "",
  stock: "",
};

export function ProductManager({
  tenantId,
  role,
}: {
  tenantId: string;
  role: TenantRole;
}) {
  const [page, setPage] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const products = useProducts(tenantId, page);
  const { create, update, remove } = useProductMutations(tenantId);

  const canManage = role === "OWNER" || role === "ADMIN";

  const busy = create.isPending || update.isPending || remove.isPending;

  function resetForm() {
    setForm(initialForm);
    setEditingId(null);
  }

  function edit(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description ?? "",
      price: String(product.priceMinor / 100),
      stock: String(product.stock),
    });
  }

  async function run(operation: () => Promise<unknown>) {
    setError("");

    try {
      await operation();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Operation failed");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canManage || busy) return;

    const input = {
      name: form.name.trim(),
      description: form.description,
      priceMinor: Math.round(Number(form.price) * 100),
      stock: Number(form.stock),
    };

    await run(async () => {
      if (editingId) {
        await update.mutateAsync({
          id: editingId,
          input,
        });
      } else {
        await create.mutateAsync(input);
        setPage(1);
      }

      resetForm();
    });
  }

  return (
    <div className="space-y-6">
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      {canManage && (
        <form
          onSubmit={handleSubmit}
          className="space-y-3 rounded-lg border p-4"
        >
          <h2 className="font-semibold">
            {editingId ? "Edit product" : "Create product"}
          </h2>

          <fieldset disabled={busy} className="space-y-3">
            <Input
              aria-label="Product name"
              placeholder="Product name"
              value={form.name}
              minLength={2}
              maxLength={200}
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <Input
              aria-label="Description"
              placeholder="Description"
              maxLength={5000}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                aria-label="Price in AED"
                type="number"
                placeholder="Price (AED)"
                min="0"
                max="21474836.47"
                step="0.01"
                value={form.price}
                required
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />

              <Input
                aria-label="Stock"
                type="number"
                placeholder="Stock"
                min="0"
                max="2147483647"
                step="1"
                value={form.stock}
                required
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit" disabled={busy}>
                {busy
                  ? "Saving..."
                  : editingId
                    ? "Update product"
                    : "Create product"}
              </Button>

              {editingId && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              )}
            </div>
          </fieldset>
        </form>
      )}

      {products.isPending && <p>Loading products...</p>}

      {products.isError && (
        <p className="text-destructive">{products.error.message}</p>
      )}

      {products.data?.data.length === 0 && (
        <p className="text-muted-foreground">No products found.</p>
      )}

      <div className="space-y-3">
        {products.data?.data.map((product) => (
          <div
            key={product.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4"
          >
            <div>
              <p className="font-semibold">{product.name}</p>

              <p className="text-sm text-muted-foreground">
                AED {(product.priceMinor / 100).toFixed(2)}
                {" · "}Stock: {product.stock}
              </p>

              <p className="text-xs">
                {product.isPublished ? "Published" : "Draft"}
              </p>
            </div>

            {canManage && (
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={busy}
                  onClick={() => edit(product)}
                >
                  Edit
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  disabled={busy}
                  onClick={() =>
                    run(() =>
                      update.mutateAsync({
                        id: product.id,
                        input: {
                          isPublished: !product.isPublished,
                        },
                      }),
                    )
                  }
                >
                  {product.isPublished ? "Unpublish" : "Publish"}
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  disabled={busy}
                  onClick={() => {
                    if (!window.confirm("Delete this product?")) return;

                    void run(async () => {
                      await remove.mutateAsync(product.id);

                      if (editingId === product.id) resetForm();

                      if (products.data?.data.length === 1) {
                        setPage((p) => Math.max(1, p - 1));
                      }
                    });
                  }}
                >
                  Delete
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      {products.data && (
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            disabled={page <= 1 || busy}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>

          <span className="text-sm">Page {page}</span>

          <Button
            variant="outline"
            disabled={page >= products.data.meta.totalPages || busy}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
