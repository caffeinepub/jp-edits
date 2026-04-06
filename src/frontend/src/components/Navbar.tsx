import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          data-ocid="nav.link"
          className="font-orbitron font-black text-xl tracking-wider gradient-text cursor-pointer bg-transparent border-0 p-0"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          JP EDITS
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                type="button"
                data-ocid="nav.link"
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hover:neon-text-purple cursor-pointer uppercase tracking-wide bg-transparent border-0"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex">
          <Button
            type="button"
            data-ocid="nav.primary_button"
            onClick={() => handleNavClick("#contact")}
            className="gradient-btn text-white font-semibold px-6 py-2 rounded-full border-0 font-exo"
          >
            <Zap className="w-4 h-4 mr-2" />
            Get an Edit
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          data-ocid="nav.toggle"
          className="md:hidden text-foreground p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-card border-b border-border/50 px-4 pb-4">
          <ul className="flex flex-col gap-3 pt-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  data-ocid="nav.link"
                  onClick={() => handleNavClick(link.href)}
                  className="block text-sm font-medium text-muted-foreground hover:text-foreground py-2 uppercase tracking-wide cursor-pointer bg-transparent border-0 w-full text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <Button
            type="button"
            data-ocid="nav.primary_button"
            onClick={() => handleNavClick("#contact")}
            className="gradient-btn text-white font-semibold w-full rounded-full border-0 mt-3"
          >
            <Zap className="w-4 h-4 mr-2" />
            Get an Edit
          </Button>
        </div>
      )}
    </header>
  );
}
