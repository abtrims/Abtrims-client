import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | AB Trims",
  description:
    "Learn about AB Trims, a trusted supplier of garment testing equipment, compliance solutions and services for the apparel industry in Bangladesh.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
