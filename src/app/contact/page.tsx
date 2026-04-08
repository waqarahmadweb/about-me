import { createMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { SocialLinks } from "@/components/sections/contact/SocialLinks";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site-config";

export const metadata = createMetadata({
  title: "Contact | Waqar Ahmad",
  description:
    "Get in touch for project inquiries, consulting, or technical partnerships. Available for remote freelance work.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Container>
        <AnimateOnScroll>
          <SectionHeading
            title="Get in Touch"
            subtitle="Have a project in mind? Let's talk."
          />
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <div className="mx-auto grid max-w-4xl gap-12 lg:grid-cols-[1fr_320px]">
            {/* Form */}
            <div>
              <ContactForm />
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Direct contact */}
              <div className="border-border bg-surface-1 rounded-lg border p-5">
                <h3 className="text-text-primary text-sm font-semibold">
                  Direct Contact
                </h3>
                <div className="mt-3 space-y-2 text-sm">
                  <p className="text-text-secondary">
                    <span className="text-text-muted">Email: </span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-teal-400 hover:underline"
                    >
                      {profile.email}
                    </a>
                  </p>
                  <p className="text-text-secondary">
                    <span className="text-text-muted">Location: </span>
                    {profile.location}
                  </p>
                  <p className="text-text-secondary">
                    <span className="text-text-muted">Timezone: </span>
                    {profile.timezone}
                  </p>
                  <p className="text-text-secondary">
                    <span className="text-text-muted">Preference: </span>
                    {profile.workPreference}
                  </p>
                </div>
              </div>

              {/* Book a call */}
              <div className="rounded-lg border border-teal-500/20 bg-teal-500/5 p-5">
                <h3 className="text-text-primary text-sm font-semibold">
                  Prefer a Live Chat?
                </h3>
                <p className="text-text-muted mt-1 text-sm">
                  Book a free 15-minute consultation call.
                </p>
                <div className="mt-3">
                  <Button
                    href={siteConfig.links.cal}
                    variant="primary"
                    size="sm"
                    external
                  >
                    Book a Call
                  </Button>
                </div>
              </div>

              {/* Social links */}
              <div>
                <h3 className="text-text-primary mb-3 text-sm font-semibold">
                  Connect
                </h3>
                <SocialLinks />
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
}
