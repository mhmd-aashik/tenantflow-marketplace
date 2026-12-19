"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { switchTenantAction } from "@/actions/tenant.actions";
import type { TenantMembership } from "@/types/tenant";

export function TenantSwitcher({
  tenants,
  activeTenantId,
}: {
  tenants: TenantMembership[];
  activeTenantId: string;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (tenantId: string) => {
      const result = await switchTenantAction(tenantId);

      if (!result.success) {
        throw new Error(result.message);
      }
    },

    onSuccess: () => {
      queryClient.clear();
      router.refresh();
    },
  });

  if (!tenants.length) return null;

  return (
    <div className="space-y-2">
      <label
        htmlFor="tenant-switcher"
        className="text-xs text-muted-foreground"
      >
        Active shop
      </label>

      <select
        id="tenant-switcher"
        value={activeTenantId}
        disabled={mutation.isPending}
        onChange={(event) => mutation.mutate(event.target.value)}
        className="w-full rounded-md border bg-background p-2 text-sm"
      >
        {tenants.map((tenant) => (
          <option key={tenant.id} value={tenant.id}>
            {tenant.name} — {tenant.role}
          </option>
        ))}
      </select>

      {mutation.isPending && <p className="text-xs">Switching shop...</p>}

      {mutation.isError && (
        <p className="text-xs text-destructive">{mutation.error.message}</p>
      )}
    </div>
  );
}
