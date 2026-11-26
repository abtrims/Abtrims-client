import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api/v1";

// Rebuilt at most once an hour, so new products show up without a deploy
export const revalidate = 3600;

interface SitemapItem {
  slug?: string;
  updatedAt?: string;
  images?: string[];
}

// A failed request leaves that part out instead of breaking the whole sitemap
const fetchList = async (path: string): Promise<SitemapItem[]> => {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
    return [];
  }
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, blogs] = await Promise.all([
    // The API only returns ACTIVE products when no status is given
    fetchList("/products?view=card&limit=10000"),
    fetchList("/blogs?limit=1000"),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/products`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/blogs`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/faq`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/refund-policy`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const productPages: MetadataRoute.Sitemap = products
    .filter((p) => p?.slug)
    .map((p) => ({
      url: `${SITE_URL}/products/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
      images: Array.isArray(p.images) ? p.images.slice(0, 1) : undefined,
    }));

  const blogPages: MetadataRoute.Sitemap = blogs
    .filter((b) => b?.slug)
    .map((b) => ({
      url: `${SITE_URL}/blogs/${b.slug}`,
      lastModified: b.updatedAt ? new Date(b.updatedAt) : undefined,
      changeFrequency: "monthly",
      priority: 0.5,
    }));

  return [...staticPages, ...productPages, ...blogPages];
}
