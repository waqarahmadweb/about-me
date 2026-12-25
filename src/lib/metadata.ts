import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";

const BASE_URL = siteConfig.url;

interface PageMeta {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export const createMetadata = ({
  title,
  description,
  path,
  image,
}: PageMeta): Metadata => {
  const url = `${BASE_URL}${path}`;
  const ogImage = image ?? `${BASE_URL}/og-default.png`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      type: "website",
      siteName: "Waqar Ahmad",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
};
