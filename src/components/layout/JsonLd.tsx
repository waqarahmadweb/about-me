import { siteConfig } from "@/data/site-config";
import { profile } from "@/data/profile";
import { services } from "@/data/services";

interface JsonLdProps {
  type: "person" | "website" | "services";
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
  sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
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

const schemaMap = {
  person: getPersonSchema,
  website: getWebSiteSchema,
  services: getServicesSchema,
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
