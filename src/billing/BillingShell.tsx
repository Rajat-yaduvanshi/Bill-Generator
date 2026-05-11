"use client";

import { startTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdminSession } from "@/lib/auth/AdminSessionContext";
import { BillOfSupplyForm } from "./BillOfSupplyForm";

export function BillingShell() {
  const { isAdmin } = useAdminSession();
  const router = useRouter();

  useEffect(() => {
    if (!isAdmin) {
      startTransition(() => {
        router.replace("/admin/login");
      });
    }
  }, [isAdmin, router]);

  if (!isAdmin) {
    return (
      <div className="py-24 text-center text-sm text-muted-foreground" role="status">
        Checking access…
      </div>
    );
  }

  return <BillOfSupplyForm />;
}
