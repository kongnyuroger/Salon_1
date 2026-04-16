"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Scissors } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#1a1a1a] shadow-lg shadow-black/50"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" id="nav-logo" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center group-hover:scale-110 transition-transform">
              <Scissors className="w-5 h-5 text-black" />
            </div>
            <div className="leading-tight">
              <span className="block text-white font-bold text-lg tracking-wider" style={{ fontFamily: "var(--font-heading)" }}>
                KINGS CUT
              </span>
              <span className="block text-gold text-[10px] tracking-[0.3em] uppercase">
                Barbershop
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                id={`nav-link-${link.label.toLowerCase()}`}
                className={`text-sm font-medium tracking-widest uppercase transition-colors duration-200 relative group ${
                  pathname === link.href
                    ? "text-gold"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-300 ${
                    pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              id="nav-book-now"
              className="hidden sm:inline-block btn-gold px-6 py-2.5 text-sm rounded-sm"
            >
              Book Now
            </Link>
            <button
              id="nav-mobile-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-2 rounded-sm hover:text-gold transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 space-y-1 border-t border-[#1a1a1a]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                id={`mobile-nav-${link.label.toLowerCase()}`}
                className={`block py-3 px-4 text-sm font-medium tracking-widest uppercase rounded-sm transition-colors ${
                  pathname === link.href
                    ? "text-gold bg-[#1a1a1a]"
                    : "text-gray-300 hover:text-white hover:bg-[#1a1a1a]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 px-4">
              <Link
                href="/contact"
                id="mobile-book-now"
                className="block btn-gold text-center px-6 py-3 text-sm rounded-sm"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
