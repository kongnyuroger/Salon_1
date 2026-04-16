import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Scissors, Star, ChevronRight, Clock, Shield, Award } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { services, testimonials, galleryImages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kings Cut Barbershop | Premium Grooming in London",
  description:
    "Clean cuts. Sharp style. Kings Cut is London's premier barbershop for precision haircuts, fades, beard trims, and luxury grooming experiences.",
};

const featuredServices = services.slice(0, 4);

const serviceIcons = [
  <Scissors key="s" className="w-6 h-6" />,
  <Scissors key="f" className="w-6 h-6" />,
  <Scissors key="sc" className="w-6 h-6" />,
  <Scissors key="b" className="w-6 h-6" />,
];

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "5K+", label: "Happy Clients" },
  { value: "4", label: "Master Barbers" },
  { value: "100%", label: "Satisfaction" },
];

const whyUs = [
  {
    icon: Award,
    title: "Master Barbers",
    desc: "Every barber certified with 5+ years of precision craftsmanship.",
  },
  {
    icon: Shield,
    title: "Premium Products",
    desc: "We use only the finest grooming brands on your hair and skin.",
  },
  {
    icon: Clock,
    title: "No Long Waits",
    desc: "Book online and walk in at exactly your appointment time.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/hero_barber.png"
            alt="Kings Cut Barbershop interior"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          {/* Overlays */}
          <div className="absolute inset-0 bg-black/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-3xl">
            <p className="text-gold text-xs font-semibold tracking-[0.5em] uppercase mb-6 animate-fade-in">
              ✦ Premium Barbershop, London ✦
            </p>
            <h1
              className="text-5xl sm:text-7xl font-bold text-white leading-[1.05] mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Clean Cuts.
              <br />
              <span className="text-gradient-gold">Sharp Style.</span>
            </h1>
            <div className="w-20 h-0.5 bg-gold mb-8" />
            <p className="text-gray-300 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
              Step into London&apos;s finest barbershop. Precision cuts, master
              craftsmen, and a luxury experience tailored just for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                id="hero-book-now"
                className="btn-gold px-10 py-4 text-sm rounded-sm inline-block text-center"
              >
                Book Your Appointment
              </Link>
              <Link
                href="/services"
                id="hero-view-services"
                className="btn-outline-gold px-10 py-4 text-sm rounded-sm inline-block text-center"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
          <span className="text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="bg-[#111111] border-y border-[#1a1a1a] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p
                  className="text-4xl font-bold text-gradient-gold mb-1"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {value}
                </p>
                <p className="text-gray-400 text-sm tracking-wider uppercase">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES PREVIEW ===== */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title="Our Signature Services"
            highlightedWord="Signature"
            subtitle="From precision fades to luxury shaves — we do it all with mastery."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                name={service.name}
                description={service.description}
                price={service.price}
                duration={service.duration}
                icon={serviceIcons[i]}
                featured={service.featured}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              id="home-all-services"
              className="inline-flex items-center gap-2 btn-outline-gold px-8 py-3 text-sm rounded-sm"
            >
              View All Services <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-24 bg-[#0f0f0f] border-y border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative h-[500px] rounded-sm overflow-hidden order-2 lg:order-1">
              <Image
                src="/shop_interior.png"
                alt="Kings Cut interior"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              {/* Badge */}
              <div className="absolute bottom-6 left-6 card-dark p-4 rounded-sm border border-gold/30">
                <p className="text-gold text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>10+</p>
                <p className="text-gray-300 text-sm">Years of Excellence</p>
              </div>
            </div>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <SectionHeading
                eyebrow="Why Kings Cut"
                title="Grooming Elevated to an Art Form"
                highlightedWord="Art Form"
                subtitle="We combine old-school craft with modern style to give you a look that turns heads."
                centered={false}
              />
              <div className="space-y-6 mt-8">
                {whyUs.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-sm bg-[#1a1a1a] border border-[#2a2a2a] group-hover:border-gold/50 flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                id="why-book-now"
                className="mt-10 inline-block btn-gold px-8 py-3.5 text-sm rounded-sm"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GALLERY PREVIEW ===== */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Work"
            title="The Cut Speaks for Itself"
            highlightedWord="Itself"
            subtitle="Explore a selection of our finest work from real clients."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.slice(0, 6).map((img) => (
              <div
                key={img.id}
                className="relative aspect-square overflow-hidden rounded-sm group cursor-pointer"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-widest text-sm uppercase">
                    {img.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/gallery"
              id="home-view-gallery"
              className="inline-flex items-center gap-2 btn-outline-gold px-8 py-3 text-sm rounded-sm"
            >
              View Full Gallery <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-24 bg-[#0f0f0f] border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Reviews"
            title="What Our Clients Say"
            highlightedWord="Clients"
            subtitle="Don't take our word for it — hear from the gentlemen we serve."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="card-dark p-6 rounded-sm hover:border-gold/30 transition-colors duration-300 group"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-gold fill-gold"
                    />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-auto border-t border-[#2a2a2a] pt-4">
                  <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-black font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 bg-[#0a0a0a] border-t border-[#1a1a1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold text-xs font-semibold tracking-[0.4em] uppercase mb-4">Ready?</p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Your Best Look Is
            <br />
            <span className="text-gradient-gold">One Appointment Away</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Walk in as a client, walk out as a king. Book your seat now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              id="cta-book-now"
              className="btn-gold px-12 py-4 text-sm rounded-sm inline-block"
            >
              Book Now
            </Link>
            <a
              href={`https://wa.me/447911234567?text=${encodeURIComponent("Hi! I'd like to book an appointment.")}`}
              id="cta-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold px-12 py-4 text-sm rounded-sm inline-block"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
