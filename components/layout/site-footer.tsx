import Link from "next/link";

const FOOTER_LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#the-dossier", label: "The Dossier" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
  { href: "#early-access", label: "Founder's Early Access" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6">
          <div className="col-span-full md:col-span-2">
            <p className="mb-2 font-mono text-sm font-bold tracking-widest text-text-primary uppercase">
              Interview KGB
            </p>
            <p className="text-xs text-text-muted">
              Know what you&apos;re walking into. &mdash; Interview Intelligence for
              Software Engineers.
            </p>
            <p className="mt-4 max-w-xs text-xs text-text-muted">
              Pre-launch landing page for the Kickstarter campaign. No payment
              required to join the early-access list.
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-xs font-semibold tracking-widest text-accent-emerald uppercase">
              Product
            </h3>
            <ul className="space-y-1.5 text-xs text-text-secondary">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-t border-border/40 pt-8">
          <p className="text-xs text-text-muted">
            &copy; 2026 Interview KGB. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <a
              href="#"
              className="text-text-muted hover:text-text-primary transition-colors"
              aria-label="Privacy"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-text-muted hover:text-text-primary transition-colors"
              aria-label="Terms"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
