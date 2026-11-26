import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | AB Trims",
  description:
    "Answers to common questions about ordering, delivery, payment and support for AB Trims garment testing and compliance products.",
  alternates: { canonical: "/faq" },
};

export default function FaqLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
