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
  fiverr: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.004 15.588a.995.995 0 1 0 .002-1.99.995.995 0 0 0-.002 1.99zm-.996-3.705h-.85c-.546 0-.846.388-.846.855h-1.369c0-1.195.924-2.063 2.215-2.063h.85c1.291 0 2.215.868 2.215 2.063v2.108c0 1.195-.924 2.063-2.215 2.063h-.85c-1.291 0-2.215-.868-2.215-2.063 0-1.186.924-2.063 2.215-2.063h.85v-1.1zm0 2.108h-.85c-.546 0-.846.388-.846.855s.3.855.846.855h.85c.546 0 .846-.388.846-.855v-.855h-.846zM14.64 7.89l.002-.062c0-.442-.282-.775-.716-.775-.434 0-.715.333-.715.775l.001.062H11.46c0-1.272.89-2.083 2.107-2.083h.358c1.218 0 2.107.81 2.107 2.083v7.019h-1.392V7.89zm-6.564 0h1.751v7.019H8.076v-7.02zm-4.45 3.01h1.392v4.01H3.626v-4.01zm.696-3.706a.995.995 0 1 0 .002 1.99.995.995 0 0 0-.002-1.99zM1 16.909V6.387h1.392v10.522H1z" />
    </svg>
  ),
  discord: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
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

          {/* Traits */}
          <div
            className="animate-fade-up mt-6 flex flex-wrap justify-center gap-2"
            style={{ animationDelay: "400ms" }}
          >
            {profile.traits.map((trait) => (
              <Badge key={trait}>{trait}</Badge>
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
