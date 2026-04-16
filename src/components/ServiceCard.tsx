import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  name: string;
  description: string;
  price: string;
  duration: string;
  icon: React.ReactNode;
  featured?: boolean;
}

export default function ServiceCard({
  name,
  description,
  price,
  duration,
  icon,
  featured = false,
}: ServiceCardProps) {
  return (
    <div
      className={`relative group rounded-sm p-8 transition-all duration-300 hover:-translate-y-2 ${
        featured
          ? "bg-[#1a1a1a] border-2 border-gold shadow-lg shadow-gold/10"
          : "card-dark hover:border-gold/50"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-6 bg-gold text-black text-[10px] font-bold tracking-widest uppercase px-3 py-1">
          Most Popular
        </span>
      )}
      {/* Icon */}
      <div
        className={`w-14 h-14 rounded-sm flex items-center justify-center mb-6 transition-colors duration-300 ${
          featured
            ? "bg-gold/20 text-gold"
            : "bg-[#222] text-gold group-hover:bg-gold/20"
        }`}
      >
        {icon}
      </div>

      {/* Info */}
      <h3 className="text-white text-xl font-bold mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        {name}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-6">{description}</p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto">
        <div>
          <span className="text-gold text-2xl font-bold">{price}</span>
          <span className="text-gray-500 text-sm ml-2">{duration}</span>
        </div>
        <Link
          href="/contact"
          className={`flex items-center gap-1 text-sm font-semibold tracking-wider uppercase transition-all duration-200 ${
            featured ? "text-gold" : "text-gray-400 group-hover:text-gold"
          }`}
        >
          Book <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
