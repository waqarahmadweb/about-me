import { siteConfig } from "@/data/site-config";
import { profile } from "@/data/profile";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";

interface JsonLdProps {
  type: "person" | "website" | "services" | "reviews";
}

const getPersonSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.shortBio,
  url: siteConfig.url,
  email: siteConfig.author.email,
  image: `${siteConfig.url}${siteConfig.ogImage}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  sameAs: [
    siteConfig.links.github,
    siteConfig.links.linkedin,
    siteConfig.links.fiverr,
  ],
  knowsAbout: [
    "Full-Stack Development",
    "WordPress",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "AI Automation",
  ],
});

const getWebSiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  author: {
    "@type": "Person",
    name: siteConfig.name,
  },
});

const getServicesSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Services offered by Waqar Ahmad",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.description,
      provider: {
        "@type": "Person",
        name: siteConfig.name,
      },
    },
  })),
});

const getReviewsSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  review: testimonials.map((t) => ({
    "@type": "Review",
    reviewBody: t.quote,
    author: {
      "@type": "Person",
      name: t.author,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: 5,
      bestRating: 5,
    },
  })),
});

const schemaMap = {
  person: getPersonSchema,
  website: getWebSiteSchema,
  services: getServicesSchema,
  reviews: getReviewsSchema,
} as const;

export const JsonLd = ({ type }: JsonLdProps) => {
  const schema = schemaMap[type]();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
