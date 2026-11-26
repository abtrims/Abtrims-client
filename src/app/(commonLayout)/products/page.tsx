import ProductListing from "@/components/modules/Product/ProductListing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore Products | AB Trims",
  description: "Shop garment testing equipment, compliance tools and quality control instruments in Bangladesh at AB Trims.",
  // Filtered views (?categoryId=, ?page=) all point back to the main list
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 transition-colors duration-300">
      <ProductListing />
    </div>
  );
}
