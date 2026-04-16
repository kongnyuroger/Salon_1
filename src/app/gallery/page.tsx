import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { galleryImages } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Gallery | Kings Cut Barbershop",
  description:
    "Explore our portfolio of precision haircuts, fades, beard sculpts, and more. See the Kings Cut difference.",
};

// Duplicate images to fill out the gallery nicely
const fullGallery = [
  ...galleryImages,
  ...galleryImages.map((img) => ({ ...img, id: img.id + 100 })),
];

export default function GalleryPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-40 pb-20 bg-[#0a0a0a] border-b border-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-gold text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Portfolio
          </p>
          <h1
            className="text-5xl sm:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Our Work
          </h1>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Every cut tells a story. Browse our gallery of real client
            transformations.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Portfolio"
            title="Crafted With Precision"
            highlightedWord="Precision"
            subtitle="Each cut is a unique masterpiece. No two are the same."
          />

          {/* Masonry-style grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {fullGallery.map((img, index) => (
              <div
                key={img.id}
                className={`relative overflow-hidden rounded-sm group cursor-pointer ${
                  // Give some items double height for a masonry feel
                  index % 5 === 0 ? "row-span-2 aspect-[1/2]" : "aspect-square"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-white font-semibold text-sm uppercase tracking-widest">
                    {img.label}
                  </span>
                  <div className="w-8 h-0.5 bg-gold mt-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0f0f0f] border-t border-[#1a1a1a]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-gold text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Love What You See?
          </p>
          <h2
            className="text-4xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Your Transformation Awaits
          </h2>
          <p className="text-gray-400 mb-10">
            Book your appointment and let our master barbers craft your perfect
            look.
          </p>
          <Link
            href="/contact"
            id="gallery-book-now"
            className="btn-gold px-12 py-4 text-sm rounded-sm inline-block"
          >
            Book Now
          </Link>
        </div>
      </section>
    </>
  );
}
