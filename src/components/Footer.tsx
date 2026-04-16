import Link from "next/link";
import { Scissors, MapPin, Phone, Clock, Share2, Globe, AtSign } from "lucide-react";

const businessHours = [
  { day: "Monday – Friday", hours: "9:00 AM – 8:00 PM" },
  { day: "Saturday", hours: "8:00 AM – 7:00 PM" },
  { day: "Sunday", hours: "10:00 AM – 5:00 PM" },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center">
                <Scissors className="w-5 h-5 text-black" />
              </div>
              <div>
                <span className="block text-white font-bold text-lg tracking-wider" style={{ fontFamily: "var(--font-heading)" }}>
                  KINGS CUT
                </span>
                <span className="block text-gold text-[10px] tracking-[0.3em] uppercase">
                  Barbershop
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium barbershop delivering clean cuts, sharp styles, and an experience fit for royalty since 2015.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {[
                { icon: Share2, label: "Instagram", href: "#" },
                { icon: Globe, label: "Facebook", href: "#" },
                { icon: AtSign, label: "Twitter", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-[#333] flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold tracking-widest uppercase text-sm mb-6 flex items-center gap-2">
              <span className="gold-divider w-6 h-0.5 inline-block" style={{ width: 24, height: 2, background: 'var(--color-gold)', display: 'inline-block' }} />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gold text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-gold transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-semibold tracking-widest uppercase text-sm mb-6 flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold" />
              Hours
            </h3>
            <ul className="space-y-3">
              {businessHours.map(({ day, hours }) => (
                <li key={day} className="text-sm">
                  <span className="text-gray-300 block">{day}</span>
                  <span className="text-gold">{hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold tracking-widest uppercase text-sm mb-6 flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold" />
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>123 Kings Street, London, EC1A 1BB</span>
              </li>
              <li>
                <a
                  href="tel:+442012345678"
                  className="flex gap-3 text-sm text-gray-400 hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  +44 20 1234 5678
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-block btn-gold px-6 py-2.5 text-sm rounded-sm"
            >
              Book Now
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Kings Cut Barbershop. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs tracking-wider">
            Crafted with care for the modern gentleman
          </p>
        </div>
      </div>
    </footer>
  );
}
