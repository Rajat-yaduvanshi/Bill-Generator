import type { Metadata } from "next";
import { ProductGrid } from "@/sections/products/ProductGrid";
import { siteConfig } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Products",
  description: `Explore industrial chillers from ${siteConfig.name} — air cooled, water cooled, oil, and process packages.`,
};

export default function ProductsPage() {
  return <ProductGrid />;
}
