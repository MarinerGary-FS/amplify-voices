import Link from "next/link";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Logo size="md" />
            <p className="mt-4 text-sm text-offwhite/50 leading-relaxed max-w-xs">
              A leadership development system built on communication, emotional intelligence, and real behavior change.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-offwhite/30 mb-5">
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-offwhite/60 hover:text-offwhite transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-offwhite/30 mb-5">
              Get Started
            </p>
            <p className="text-sm text-offwhite/60 leading-relaxed mb-5">
              Ready to develop leaders in your organization? Let&apos;s talk.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-purple text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-purple-dark transition-colors"
            >
              Book a Free Call
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-offwhite/30">
            © {new Date().getFullYear()} Amplify Voices. All rights reserved.
          </p>
          <p className="text-xs text-offwhite/30 italic">
            Where Communication Becomes Leadership
          </p>
        </div>
      </div>
    </footer>
  );
}
