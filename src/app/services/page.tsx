import type { Metadata } from "next";
import Link from "next/link";
import { Scissors, Smile, Package, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services & Pricing | Kings Cut Barbershop",
  description:
    "Browse our full menu of barber services: haircuts, fades, beard trims, hot towel shaves, and more. Premium quality at fair prices.",
};

const categories = [
  { id: "hair", label: "Haircuts", icon: Scissors },
  { id: "beard", label: "Beard & Shave", icon: Smile },
  { id: "combo", label: "Combos", icon: Package },
  { id: "extras", label: "Extras", icon: Package },
];

const categoryHeadings: Record<string, { title: string; subtitle: string }> = {
  hair: {
    title: "Haircut Services",
    subtitle: "From classic cuts to modern fades — precision in every snip.",
  },
  beard: {
    title: "Beard & Shave",
    subtitle: "Sculpted, defined, and groomed to perfection.",
  },
  combo: {
    title: "Combo Deals",
    subtitle: "The full treatment — maximum style for maximum value.",
  },
  extras: {
    title: "Add-On Extras",
    subtitle: "Elevate your experience with our premium treatments.",
  },
};

export default function ServicesPage() {
  const getServicesByCategory = (cat: string) =>
    services.filter((s) => s.category === cat);

  const serviceIcon = <Scissors className="w-6 h-6" />;

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-40 pb-20 bg-[#0a0a0a] border-b border-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-gold text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Pricing & Packages
          </p>
          <h1
            className="text-5xl sm:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Our Services
          </h1>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Every service is delivered with mastery, care, and the finest
            grooming products available.
          </p>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="sticky top-20 z-40 bg-[#111111] border-b border-[#1a1a1a] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-0 no-scrollbar">
            {categories.map(({ id, label, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                id={`service-cat-${id}`}
                className="flex items-center gap-2 px-6 py-4 text-sm font-medium tracking-widest uppercase text-gray-400 hover:text-gold border-b-2 border-transparent hover:border-gold transition-all duration-200 whitespace-nowrap"
              >
                <Icon className="w-4 h-4" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Service Sections */}
      {categories.map(({ id }) => {
        const cat = getServicesByCategory(id);
        if (cat.length === 0) return null;
        const { title, subtitle } = categoryHeadings[id];

        return (
          <section
            key={id}
            id={id}
            className="py-20 bg-[#0a0a0a] border-b border-[#1a1a1a] scroll-mt-36"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading eyebrow={id} title={title} subtitle={subtitle} />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.map((service) => (
                  <ServiceCard
                    key={service.id}
                    name={service.name}
                    description={service.description}
                    price={service.price}
                    duration={service.duration}
                    icon={serviceIcon}
                    featured={service.featured}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="py-20 bg-[#0f0f0f]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-gold text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Ready to Book?
          </p>
          <h2
            className="text-4xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Find Your Perfect Service
          </h2>
          <p className="text-gray-400 mb-10">
            Not sure what you need? Contact us and our barbers will recommend
            the best treatment for your style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              id="services-book-now"
              className="btn-gold px-10 py-4 text-sm rounded-sm inline-flex items-center gap-2"
            >
              Book Appointment <ChevronRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/447911234567"
              id="services-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold px-10 py-4 text-sm rounded-sm inline-block"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
