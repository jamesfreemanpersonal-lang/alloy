"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { VariantA } from "./variant-a";
import { VariantB } from "./variant-b";
import { VariantC } from "./variant-c";

function LoginRouter() {
  const searchParams = useSearchParams();
  const variant = searchParams.get("variant");

  if (variant === "b") return <VariantB />;
  if (variant === "c") return <VariantC />;
  return <VariantA />;
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 text-xs text-zinc-500">
          Loading…
        </div>
      }
    >
      <LoginRouter />
    </Suspense>
  );
}
