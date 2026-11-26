import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | AB Trims",
  description:
    "The terms and conditions for buying from and using the AB Trims website.",
  alternates: { canonical: "/terms" },
};

export default function TermsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
