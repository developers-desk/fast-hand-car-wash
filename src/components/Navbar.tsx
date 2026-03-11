import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`sticky-nav ${scrolled ? "shadow-lg" : ""}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:px-8">
        <a href="#" className="font-heading font-bold text-lg md:text-xl text-secondary-foreground">
          Fast Hand <span className="aqua-gradient-text">Car Wash</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-secondary-foreground/70 hover:text-aqua-glow transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+447426391960"
            className="aqua-glow-btn px-4 py-2 rounded-lg text-sm flex items-center gap-2"
          >
            <Phone size={14} /> Call Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-secondary-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-secondary-foreground/10"
            style={{ background: "hsl(220 25% 8% / 0.95)" }}
          >
            <div className="flex flex-col gap-3 px-4 py-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    const id = l.href.replace("#", "");
                    setTimeout(() => {
                      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                    }, 300);
                  }}
                  className="text-secondary-foreground/70 hover:text-aqua-glow transition-colors py-1"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="tel:+447426391960"
                className="aqua-glow-btn px-4 py-2 rounded-lg text-sm text-center flex items-center justify-center gap-2 mt-2"
              >
                <Phone size={14} /> Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
