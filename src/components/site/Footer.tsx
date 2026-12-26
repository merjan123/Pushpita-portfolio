import { navLinks, profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-4xl font-medium">
              Merjan Rahman<span className="text-rose">.</span>
            </p>
            <p className="mt-3 font-display text-xl text-ink-foreground/80 italic">
              Building My Future, One Opportunity at a Time.
            </p>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="break-all text-sm underline-offset-4 transition-colors hover:text-rose hover:underline"
          >
            {profile.email}
          </a>
        </div>
        <nav aria-label="Footer" className="mt-12 border-t border-ink-foreground/15 pt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {[...navLinks, { href: "#contact", label: "Contact" }].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.72rem] uppercase tracking-[0.2em] text-ink-foreground/75 transition-colors hover:text-rose"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-10 text-sm text-ink-foreground/70">
          © 2026 Merjan Rahman. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
