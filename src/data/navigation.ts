import type { NavLink, SocialLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    href: "https://github.com/waqarahmadweb",
    label: "View my code on GitHub",
    icon: "github",
  },
  {
    platform: "LinkedIn",
    href: "https://www.linkedin.com/in/iahmadwaqar/",
    label: "Connect on LinkedIn",
    icon: "linkedin",
  },
  {
    platform: "Fiverr",
    href: "https://www.fiverr.com/iwaqar_ahmad",
    label: "Hire me on Fiverr",
    icon: "fiverr",
  },
  {
    platform: "Discord",
    href: "https://discord.com/users/waqarahmadweb",
    label: "Chat on Discord",
    icon: "discord",
  },
];
