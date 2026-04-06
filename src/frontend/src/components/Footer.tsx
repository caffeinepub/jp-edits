import { Heart } from "lucide-react";
import { SiInstagram, SiX, SiYoutube } from "react-icons/si";

const socialLinks = [
  { icon: SiYoutube, href: "#", label: "YouTube" },
  { icon: SiInstagram, href: "#", label: "Instagram" },
  { icon: SiX, href: "#", label: "X" },
];

const quickLinks = [
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border/30 bg-background relative overflow-hidden">
      {/* Gradient overlay top */}
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.62 0.26 295 / 0.5), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start mb-8">
          {/* Logo & tagline */}
          <div>
            <h2 className="font-orbitron font-black text-2xl gradient-text mb-2">
              JP EDITS
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">
              Anime edits crafted with passion by a 13-year-old prodigy.
            </p>
            <div className="flex items-center gap-3 mt-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  data-ocid="nav.link"
                  className="w-8 h-8 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:neon-border transition-all duration-200 text-xs"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-orbitron font-bold text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    data-ocid="nav.link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(href);
                    }}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer hover:text-neon-purple"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-orbitron font-bold text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
              Contact
            </h3>
            <div className="space-y-2">
              <a
                href="tel:6359606424"
                data-ocid="contact.link"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                📞 6359606424
              </a>
              <a
                href="mailto:jainishpanchasara@gmail.com"
                data-ocid="contact.link"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors break-all"
              >
                ✉️ jainishpanchasara@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-6"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.28 0.07 285), transparent)",
          }}
        />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} Jainish Panchasara. All rights reserved.</p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-foreground transition-colors"
          >
            Built with{" "}
            <Heart className="w-3 h-3 text-neon-purple fill-current" /> using
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
