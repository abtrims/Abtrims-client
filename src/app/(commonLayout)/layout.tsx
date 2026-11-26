import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import MobileBottomNav from "@/components/shared/navbar/MobileBottomNav";
import SitePopup from "@/components/shared/SitePopup";
import GtmScript from "@/components/shared/GtmScript";
import { getUserInfo } from "@/services/auth.services";
import { getSiteSettings } from "@/services/siteSetting.services";
import { SITE_NAME, SITE_URL, toJsonLd } from "@/lib/seo";

export default async function CommonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Independent requests, fetched together
  const [userInfo, siteSettingsRes] = await Promise.all([
    getUserInfo(),
    getSiteSettings(),
  ]);
  const siteSettings = siteSettingsRes.data;

  // Business details for Google's knowledge panel / search results
  const sameAs = [
    siteSettings?.facebook,
    siteSettings?.youtube,
    siteSettings?.instagram,
    siteSettings?.linkedin,
    siteSettings?.tiktok,
  ].filter(Boolean);
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteSettings?.siteName || SITE_NAME,
    url: SITE_URL,
    logo: siteSettings?.logo || `${SITE_URL}/mainlogo.jpeg`,
    ...(siteSettings?.description && { description: siteSettings.description }),
    ...(siteSettings?.email && { email: siteSettings.email }),
    ...(siteSettings?.phone && { telephone: siteSettings.phone }),
    ...(siteSettings?.address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: siteSettings.address,
        addressCountry: "BD",
      },
    }),
    ...(sameAs.length > 0 && { sameAs }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(organizationJsonLd) }}
      />
      <GtmScript />
      <Navbar userInfo={userInfo} siteSettings={siteSettings} />
      <main className="min-h-screen">{children}</main>
      <Footer siteSettings={siteSettings} />
      <MobileBottomNav userInfo={userInfo} />
      <SitePopup />
    </>
  );
}

