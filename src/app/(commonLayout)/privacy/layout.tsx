import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | AB Trims",
  description:
    "How AB Trims collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
