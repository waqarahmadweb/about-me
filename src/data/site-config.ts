import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Waqar Ahmad",
  title: "Waqar Ahmad | Full-Stack Engineer & WordPress Architect",
  description:
    "Senior Full-Stack Developer & WordPress Solutions Architect with 5+ years building and scaling production platforms. Specializing in custom plugin engineering, React/Next.js, and AI automation.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://waqarahmad.dev",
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
    fiverr: "https://www.fiverr.com/iwaqar_ahmad",
    discord: "https://discord.com/users/waqarahmadweb",
    cal: "https://cal.com/waqar-ahmad-web",
  },
};
