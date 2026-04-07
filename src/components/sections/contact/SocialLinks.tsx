import { socialLinks } from "@/data/navigation";

export const SocialLinks = () => {
  return (
    <div className="space-y-3">
      {socialLinks.map((link) => (
        <a
          key={link.platform}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="border-border bg-surface-1 hover:border-border/80 hover:bg-surface-2 flex items-center gap-3 rounded-lg border p-4 transition-colors"
        >
          <div className="bg-surface-3 flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-teal-400">
            {link.platform.charAt(0)}
          </div>
          <div>
            <p className="text-text-primary text-sm font-medium">
              {link.platform}
            </p>
            <p className="text-text-muted text-xs">{link.label}</p>
          </div>
        </a>
      ))}
    </div>
  );
};
