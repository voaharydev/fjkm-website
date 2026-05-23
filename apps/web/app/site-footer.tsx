const footerLinks = [
  { href: "https://www.facebook.com/", label: "Facebook" },
  { href: "https://www.youtube.com/", label: "YouTube" },
  { href: "https://zoom.us/", label: "Zoom" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto flex w-[min(1120px,calc(100%_-_32px))] flex-col gap-6 py-8 text-sm md:flex-row md:items-center md:justify-between">
        <p className="font-semibold">2026 &copy; FJKM Quebec</p>

        <div className="flex items-center gap-2">
          <p className="font-semibold text-[var(--foreground)]">Contact:</p>
          <a
            href="mailto:contact@fjkmquebec.ca"
            className="text-[var(--muted)] hover:text-[var(--primary)]"
          >
            contact@fjkmquebec.ca
          </a>
          <span className="text-[var(--muted)]">•</span>
          <a href="tel:+15818888888" className="text-[var(--muted)] hover:text-[var(--primary)]">
            +1 (581) 888-8888
          </a>
        </div>

        <nav
          className="flex flex-wrap gap-x-5 gap-y-2 text-[var(--muted)]"
          aria-label="Navigation pied de page"
        >
          {footerLinks.map((link) => (
            <a
              className="hover:text-[var(--primary)]"
              href={link.href}
              key={link.href}
              rel="noreferrer"
              target="_blank"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
