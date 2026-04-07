import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { navLinks, socialLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";

const currentYear = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className="border-border-subtle bg-surface-0 border-t">
      <Container className="py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-text-primary font-mono text-lg font-bold"
            >
              {siteConfig.name}
            </Link>
            <p className="text-text-secondary mt-2 max-w-xs text-sm">
              {siteConfig.description.slice(0, 120)}...
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-text-muted mb-3 text-sm font-semibold tracking-wider uppercase">
              Pages
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm transition-colors hover:text-teal-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-text-muted mb-3 text-sm font-semibold tracking-wider uppercase">
              Connect
            </h3>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary text-sm transition-colors hover:text-teal-400"
                  >
                    {link.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-border-subtle text-text-muted mt-10 border-t pt-6 text-center text-sm">
          &copy; {currentYear} {siteConfig.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};
