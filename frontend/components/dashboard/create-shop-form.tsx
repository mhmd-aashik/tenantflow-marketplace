"use client";

import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { createTenantAction } from "@/actions/tenant.actions";

export function CreateShopForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      const result = await createTenantAction({
        name,
        slug,
      });

      if (!result.success) {
        throw new Error(result.message);
      }

      return result.data;
    },

    onSuccess: () => {
      setName("");
      setSlug("");
      router.refresh();
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!mutation.isPending) {
      mutation.mutate();
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create a shop</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Shop name</Label>

            <Input
              id="name"
              value={name}
              placeholder="Electronics Hub"
              minLength={2}
              maxLength={150}
              disabled={mutation.isPending}
              required
              onChange={(event) => {
                const value = event.target.value;

                setName(value);
                setSlug(
                  value
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-+|-+$/g, ""),
                );
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">Shop slug</Label>

            <Input
              id="slug"
              value={slug}
              minLength={2}
              maxLength={150}
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              disabled={mutation.isPending}
              onChange={(event) => setSlug(event.target.value)}
              required
            />
          </div>

          {mutation.isError && (
            <p role="alert" className="text-sm text-destructive">
              {mutation.error.message}
            </p>
          )}

          {mutation.isSuccess && (
            <p className="text-sm text-green-600">Shop created successfully.</p>
          )}

          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Creating..." : "Create shop"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
