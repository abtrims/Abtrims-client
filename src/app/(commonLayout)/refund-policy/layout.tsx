import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | AB Trims",
  description:
    "AB Trims return, replacement and refund policy for orders.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
