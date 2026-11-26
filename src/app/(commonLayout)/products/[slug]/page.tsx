/* eslint-disable @typescript-eslint/no-explicit-any */
import ProductDetails from "@/components/modules/Product/ProductDetails";
import { getProductBySlug } from "@/services/product.services";
import { getSiteSettings } from "@/services/siteSetting.services";
import { stripHtml } from "@/lib/utils";
import { SITE_URL, toJsonLd } from "@/lib/seo";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

// generateMetadata and the page both need the product; one request serves both
const loadProduct = cache((slug: string) => getProductBySlug(slug));

const HIDDEN_STATUSES = ["DRAFT", "DELETED"];

// schema.org Product data, so Google can show price, stock and rating
const buildProductJsonLd = (product: any) => {
  const url = `${SITE_URL}/products/${product.slug}`;
  const variants: any[] = product.variants || [];
  const prices = variants.length
    ? variants.map((v) => Number(v.sellPrice)).filter((n) => n > 0)
    : [];
  const inStock =
    product.status !== "OUT_OF_STOCK" &&
    (product.stock > 0 || variants.some((v) => v.stock > 0));
  const availability = inStock
    ? "https://schema.org/InStock"
    : "https://schema.org/OutOfStock";
  const reviews: any[] = product.reviews || [];

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: stripHtml(product.shortDescription || product.description || ""),
    image: product.images || [],
    url,
    ...(product.sku && { sku: product.sku }),
    ...(product.brand?.name && {
      brand: { "@type": "Brand", name: product.brand.name },
    }),
    ...(product.category?.name && { category: product.category.name }),
    offers:
      prices.length > 1
        ? {
            "@type": "AggregateOffer",
            priceCurrency: "BDT",
            lowPrice: Math.min(...prices),
            highPrice: Math.max(...prices),
            offerCount: prices.length,
            availability,
            url,
          }
        : {
            "@type": "Offer",
            priceCurrency: "BDT",
            price: prices[0] || product.sellPrice,
            availability,
            itemCondition: "https://schema.org/NewCondition",
            url,
          },
    ...(reviews.length > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: (
          reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length
        ).toFixed(1),
        reviewCount: reviews.length,
      },
    }),
  };
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const response = await loadProduct(slug);
    const product = response?.data;

    if (!product) {
      return { title: "Product Not Found", robots: { index: false } };
    }

    const description = stripHtml(product.shortDescription || "").slice(0, 160);
    const url = `/products/${product.slug}`;
    const images = (product.images || []).slice(0, 1);

    return {
      title: `${product.name} | AB Trims`,
      description,
      alternates: { canonical: url },
      openGraph: {
        type: "website",
        url,
        title: product.name,
        description,
        images,
      },
      twitter: {
        card: "summary_large_image",
        title: product.name,
        description,
        images,
      },
      // Drafts stay viewable for admins but are kept out of search results
      ...(HIDDEN_STATUSES.includes(product.status) && {
        robots: { index: false, follow: false },
      }),
    };
  } catch (error) {
    return { title: "Product | AB Trims" };
  }
}

export default async function ProductDetailsPage({ params }: Props) {
  const { slug } = await params;
  // Started now so it loads alongside the product
  const siteSettingsPromise = getSiteSettings()
    .then((res) => res.data)
    .catch(() => null);

  let product = null;
  let hasError = false;

  try {
    const response = await loadProduct(slug);
    product = response?.data;
  } catch (error) {
    hasError = true;
  }

  if (hasError) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-destructive">Error</h1>
          <p className="text-muted-foreground">
            Failed to load product details. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const siteSettings = await siteSettingsPromise;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(buildProductJsonLd(product)) }}
      />
      <ProductDetails product={product} siteSettings={siteSettings} />
    </>
  );
}
