import Link from "next/link";

const FOOTER_LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#the-dossier", label: "The Dossier" },
  { href: "#the-difference", label: "The Difference" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
  { href: "#early-access", label: "Founder's Early Access" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-800/80 bg-[#050505]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
              />
              <span className="text-base font-semibold tracking-tight text-white">
                Interview<span className="text-emerald-400">KGB</span>
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-neutral-300">
              Know what you&apos;re walking into. &mdash; Interview Intelligence
              for Software Engineers.
            </p>
            <p className="mt-3 max-w-md text-xs text-neutral-500 leading-relaxed">
              Pre-launch landing page for the upcoming Kickstarter campaign. No
              payment is required to join the Founder&apos;s Early-Access List.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs text-neutral-400">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
              Pre-Launch
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Get notified when the Kickstarter campaign launches and unlock the
              Founder&apos;s Early-Bird offer.
            </p>
            <Link
              href="#early-access"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-neutral-200"
            >
              <span>Join Early Access</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-neutral-800/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-neutral-500">
            &copy; 2026 Interview KGB. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-neutral-500">
            <a
              href="#early-access"
              className="hover:text-neutral-300 transition-colors"
            >
              Kickstarter Pre-Launch
            </a>
            <a
              href="#faq"
              className="hover:text-neutral-300 transition-colors"
            >
              FAQ &amp; Disclosures
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
