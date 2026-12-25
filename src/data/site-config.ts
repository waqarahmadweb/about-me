import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Waqar Ahmad",
  title: "Waqar Ahmad | WordPress Engineer & Full-Stack Developer",
  description:
    "WordPress engineer, full-stack developer and AI specialist with 6+ years of experience. I fix old systems and connect them to modern ones.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://waqar-web.tryme.co",
  ogImage: "/og-default.png",
  author: {
    name: "Waqar Ahmad",
    email: "waqarahmadweb@gmail.com",
    location: "Islamabad, Pakistan",
    timezone: "PKT (UTC+5)",
  },
  links: {
    github: "https://github.com/waqarahmadweb",
    linkedin: "https://www.linkedin.com/in/iahmadwaqar/",
    cal: "https://cal.com/waqar-ahmad-web",
  },
};
