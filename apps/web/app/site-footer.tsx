const footerLinks = [
  { href: "https://www.facebook.com/", label: "Facebook" },
  { href: "https://www.youtube.com/", label: "YouTube" },
  { href: "https://zoom.us/", label: "Zoom" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[var(--background)]">
      <div className="mx-auto grid w-[min(1120px,calc(100%_-_32px))] gap-6 py-8 text-sm sm:grid-cols-[1fr_auto] sm:items-start lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <p className="font-semibold sm:col-span-2 lg:col-span-1">2026 &copy; FJKM Quebec</p>

        <address className="not-italic">
          <div className="flex flex-col gap-1.5 sm:items-start lg:items-center">
            <p className="font-semibold text-foreground">Contact:</p>
            <div className="flex flex-col gap-1.5 text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-1">
              <a href="mailto:contact@fjkmquebec.ca" className="break-words hover:text-primary">
                contact@fjkmquebec.ca
              </a>
              <span className="hidden sm:inline" aria-hidden="true">
                •
              </span>
              <a href="tel:+15818888888" className="hover:text-primary">
                +1 (581) 888-8888
              </a>
            </div>
          </div>
        </address>

        <nav
          className="flex flex-wrap gap-x-5 gap-y-2 text-muted sm:justify-end"
          aria-label="Navigation pied de page"
        >
          {footerLinks.map((link) => (
            <a
              className="hover:text-primary"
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
