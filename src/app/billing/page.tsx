import type { Metadata } from "next";
import { BillingShell } from "@/billing/BillingShell";

export const metadata: Metadata = {
  title: "Billing",
  robots: { index: false, follow: false },
};

export default function BillingPage() {
  return <BillingShell />;
}
