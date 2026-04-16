"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, MessageCircle, Send, CheckCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { businessInfo } from "@/lib/data";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(
    `Hi! I'd like to book an appointment at Kings Cut. My name is ${formState.name || "..."}.`
  )}`;

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-40 pb-20 bg-[#0a0a0a] border-b border-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-gold text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Get In Touch
          </p>
          <h1
            className="text-5xl sm:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Book Your Appointment
          </h1>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Fill out the form below or message us on WhatsApp — we&apos;ll confirm
            your booking within the hour.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Info Panel */}
            <div className="lg:col-span-1 space-y-6">
              <SectionHeading
                eyebrow="Find Us"
                title="Visit the Shop"
                centered={false}
              />

              {/* Info Cards */}
              <div className="card-dark p-6 rounded-sm space-y-5">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm mb-1">Address</p>
                    <p className="text-gray-400 text-sm">{businessInfo.address}</p>
                  </div>
                </div>

                <div className="h-px bg-[#2a2a2a]" />

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm mb-1">Phone</p>
                    <a
                      href={`tel:${businessInfo.phone}`}
                      className="text-gray-400 text-sm hover:text-gold transition-colors"
                    >
                      {businessInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="h-px bg-[#2a2a2a]" />

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm mb-1">WhatsApp</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 text-sm hover:text-gold transition-colors"
                    >
                      Chat with us directly
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="card-dark p-6 rounded-sm">
                <h3 className="text-white font-semibold flex items-center gap-2 mb-4 text-sm">
                  <Clock className="w-4 h-4 text-gold" />
                  Opening Hours
                </h3>
                <div className="space-y-3">
                  {businessInfo.hours.map(({ day, hours }) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="text-gray-400">{day}</span>
                      <span className="text-gold font-medium">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={whatsappUrl}
                id="contact-whatsapp-btn"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white font-bold rounded-sm tracking-wider uppercase text-sm hover:bg-[#1da851] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Book via WhatsApp
              </a>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="card-dark rounded-sm p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mb-6">
                    <CheckCircle className="w-8 h-8 text-gold" />
                  </div>
                  <h3
                    className="text-2xl font-bold text-white mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Booking Request Sent!
                  </h3>
                  <p className="text-gray-400 max-w-sm">
                    We&apos;ve received your request and will confirm your
                    appointment within the hour. See you soon!
                  </p>
                </div>
              ) : (
                <form
                  id="contact-form"
                  onSubmit={handleSubmit}
                  className="card-dark rounded-sm p-8 space-y-6"
                >
                  <h2
                    className="text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Request an Appointment
                  </h2>
                  <p className="text-gray-400 text-sm mb-6">
                    We&apos;ll get back to you with a confirmed time slot.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-gray-300 text-sm font-medium mb-2 tracking-wide"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="James Wilson"
                        className="w-full bg-[#111] border border-[#2a2a2a] focus:border-gold text-white text-sm px-4 py-3 rounded-sm outline-none transition-colors placeholder-gray-600"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-gray-300 text-sm font-medium mb-2 tracking-wide"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        required
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="+44 7700 000000"
                        className="w-full bg-[#111] border border-[#2a2a2a] focus:border-gold text-white text-sm px-4 py-3 rounded-sm outline-none transition-colors placeholder-gray-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-gray-300 text-sm font-medium mb-2 tracking-wide"
                    >
                      Service
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formState.service}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#2a2a2a] focus:border-gold text-white text-sm px-4 py-3 rounded-sm outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select a service...</option>
                      <option value="classic-cut">Classic Haircut — £25</option>
                      <option value="skin-fade">Skin Fade — £30</option>
                      <option value="scissor-cut">Scissor Cut — £35</option>
                      <option value="beard-trim">Beard Trim — £15</option>
                      <option value="hot-towel-shave">Hot Towel Shave — £30</option>
                      <option value="cut-and-beard">Cut & Beard Combo — £40</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-gray-300 text-sm font-medium mb-2 tracking-wide"
                    >
                      Additional Notes
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Preferred date/time, style references, or any special requests..."
                      className="w-full bg-[#111] border border-[#2a2a2a] focus:border-gold text-white text-sm px-4 py-3 rounded-sm outline-none transition-colors placeholder-gray-600 resize-none"
                    />
                  </div>

                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={loading}
                    className="w-full btn-gold py-4 text-sm rounded-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Booking Request
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-[#0a0a0a] pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm overflow-hidden border border-[#1a1a1a] h-80 relative">
            {/* Map placeholder with a styled overlay */}
            <div className="absolute inset-0 bg-[#111111] flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-10 h-10 text-gold mx-auto mb-3" />
                <p className="text-white font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
                  {businessInfo.address}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessInfo.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-map-link"
                  className="mt-4 inline-block text-gold text-sm hover:underline underline-offset-2"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
