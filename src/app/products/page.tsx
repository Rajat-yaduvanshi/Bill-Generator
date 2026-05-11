import type { Metadata } from "next";
import { ProductGrid } from "@/sections/products/ProductGrid";
import { siteConfig } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Products",
  description: `Chiller packages from ${siteConfig.name} for dairies and bulk milk operations — air cooled, water cooled, oil, and process duty lines.`,
};

export default function ProductsPage() {
  return <ProductGrid />;
}
