import { Metadata } from "next";

// No canonical here: it would carry over to every article under /blogs
export const metadata: Metadata = {
  title: "Journal | AB Trims",
  description:
    "Guides, news and insights on garment testing, compliance and quality control from AB Trims.",
};

export default function BlogsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
