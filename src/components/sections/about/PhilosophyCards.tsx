import { profile } from "@/data/profile";

export const PhilosophyCards = () => {
  return (
    <div className="space-y-8">
      {/* Philosophy quote */}
      <blockquote className="border-border bg-surface-1 rounded-lg border p-6">
        <p className="text-text-secondary text-lg leading-relaxed italic">
          &ldquo;{profile.philosophy}&rdquo;
        </p>
        <footer className="text-text-muted mt-3 text-sm">
          — {profile.philosophyAuthor}
        </footer>
      </blockquote>

      {/* Interests */}
      <div className="grid gap-4 sm:grid-cols-2">
        {profile.interests.map((interest) => (
          <div
            key={interest.title}
            className="border-border bg-surface-1 rounded-lg border p-5"
          >
            <h3 className="text-text-primary text-sm font-semibold">
              {interest.title}
            </h3>
            <p className="text-text-muted mt-1 text-sm">
              {interest.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
