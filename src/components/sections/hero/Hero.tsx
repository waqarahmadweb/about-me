import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";

const socialIcons: Record<string, React.ReactNode> = {
  github: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  linkedin: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
};

export const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Subtle gradient background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_oklch(0.65_0.15_192_/_0.08)_0%,_transparent_60%)]" />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          {/* Availability badge */}
          <div
            className="animate-fade-up mb-8 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/5 px-4 py-1.5"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-2 w-2 rounded-full bg-teal-500" />
            <span className="text-sm text-teal-400">
              {profile.availability}
            </span>
          </div>

          {/* Name & role */}
          <h1
            className="animate-fade-up text-text-primary text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "100ms" }}
          >
            {profile.name}
          </h1>

          <p
            className="animate-fade-up mt-4 font-mono text-lg text-teal-400 sm:text-xl"
            style={{ animationDelay: "200ms" }}
          >
            {profile.role}
          </p>

          {/* Short bio */}
          <p
            className="animate-fade-up text-text-secondary mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
            style={{ animationDelay: "300ms" }}
          >
            {profile.shortBio}
          </p>

          {/* Focus areas */}
          <div
            className="animate-fade-up mt-6 flex flex-wrap justify-center gap-2"
            style={{ animationDelay: "400ms" }}
          >
            {profile.focusAreas.map((area) => (
              <Badge key={area}>{area}</Badge>
            ))}
          </div>

          {/* CTAs */}
          <div
            className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animationDelay: "500ms" }}
          >
            <Button href="/projects" size="lg">
              View My Work
            </Button>
            <Button
              href={siteConfig.links.cal}
              variant="secondary"
              size="lg"
              external
            >
              Book a Call
            </Button>
          </div>

          {/* Social links */}
          <div
            className="animate-fade-up mt-10 flex items-center justify-center gap-4"
            style={{ animationDelay: "600ms" }}
          >
            {socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="border-border bg-surface-1 text-text-muted rounded-lg border p-2.5 transition-colors hover:border-teal-500/40 hover:text-teal-400"
              >
                {socialIcons[link.icon]}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
