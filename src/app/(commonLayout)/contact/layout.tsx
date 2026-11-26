import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | AB Trims",
  description:
    "Get in touch with AB Trims for garment testing equipment, compliance solutions, quotes and after-sales support in Bangladesh.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
