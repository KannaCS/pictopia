"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { MessageCircle, Phone, Clock, CheckCircle, ArrowRight, Star } from "lucide-react";

export function WhatsAppCTA() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const [isWhatsAppLoading, setIsWhatsAppLoading] = useState(false);
  const [isPhoneLoading, setIsPhoneLoading] = useState(false);

  useEffect(() => {
    if (ctaRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(
                ".cta-element",
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power3.out" }
              );
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(ctaRef.current);
      return () => observer.disconnect();
    }
  }, []);

  const handleWhatsAppClick = async () => {
    setIsWhatsAppLoading(true);
    
    // Simulate loading delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const message = encodeURIComponent(
      "Halo! Saya tertarik dengan layanan photobox Pictopia. Bisa saya konsultasi lebih lanjut?"
    );
    const phoneNumber = "6281234567890";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, "_blank");
    
    setIsWhatsAppLoading(false);
  };

  const handlePhoneClick = async () => {
    setIsPhoneLoading(true);
    
    // Simulate loading delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    window.location.href = "tel:+6281234567890";
    
    setIsPhoneLoading(false);
  };

  return (
    <section ref={ctaRef} className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Siap Memesan Photobox?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hubungi kami sekarang untuk konsultasi gratis dan mendapatkan penawaran terbaik
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="cta-element text-center group p-6 rounded-xl hover:bg-white/50 transition-all duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors duration-200">
                <MessageCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-200">
                Konsultasi Gratis
              </h3>
              <p className="text-gray-600">
                Dapatkan saran profesional untuk event Anda tanpa biaya
              </p>
            </div>

            <div className="cta-element text-center group p-6 rounded-xl hover:bg-white/50 transition-all duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors duration-200">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                Respon Cepat
              </h3>
              <p className="text-gray-600">
                Tim kami siap melayani 24/7 untuk kebutuhan Anda
              </p>
            </div>

            <div className="cta-element text-center group p-6 rounded-xl hover:bg-white/50 transition-all duration-300">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-200 transition-colors duration-200">
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors duration-200">
                Booking Mudah
              </h3>
              <p className="text-gray-600">
                Proses pemesanan yang simpel dan transparan
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Hubungi Kami Sekarang
              </h3>
              <p className="text-lg text-gray-600">
                Pilih cara yang paling nyaman untuk menghubungi kami
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* WhatsApp Button */}
              <button
                onClick={handleWhatsAppClick}
                disabled={isWhatsAppLoading}
                className="cta-element bg-green-600 text-white p-6 rounded-xl hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex flex-col items-center justify-center space-y-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group"
                aria-label="Konsultasi via WhatsApp"
              >
                {isWhatsAppLoading ? (
                  <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <MessageCircle className="w-12 h-12 group-hover:scale-110 transition-transform duration-200" />
                )}
                <div>
                  <h4 className="text-xl font-semibold mb-2">WhatsApp</h4>
                  <p className="text-green-100">Konsultasi langsung via WhatsApp</p>
                </div>
                {!isWhatsAppLoading && (
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                )}
              </button>

              {/* Phone Button */}
              <button
                onClick={handlePhoneClick}
                disabled={isPhoneLoading}
                className="cta-element bg-blue-600 text-white p-6 rounded-xl hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex flex-col items-center justify-center space-y-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group"
                aria-label="Hubungi via telepon"
              >
                {isPhoneLoading ? (
                  <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Phone className="w-12 h-12 group-hover:scale-110 transition-transform duration-200" />
                )}
                <div>
                  <h4 className="text-xl font-semibold mb-2 text-center">Telepon</h4>
                  <p className="text-blue-100 text-center">Hubungi kami langsung</p>
                </div>
                {!isPhoneLoading && (
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                )}
              </button>
            </div>

            {/* Contact Info */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
              <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <h5 className="font-semibold text-gray-900 mb-2">Jam Operasional</h5>
                <p className="text-gray-600">Senin - Minggu</p>
                <p className="text-gray-600">08:00 - 22:00 WIB</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <h5 className="font-semibold text-gray-900 mb-2">Lokasi</h5>
                <p className="text-gray-600">Jakarta, Indonesia</p>
                <p className="text-gray-600">Layanan di seluruh Indonesia</p>
              </div>
            </div>

            {/* Features */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm text-gray-600">Setup Gratis</span>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm text-gray-600">Operator Profesional</span>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm text-gray-600">Hasil Foto Berkualitas</span>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm text-gray-600">Garansi 100%</span>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl">
              <div className="flex items-center justify-center space-x-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">Event Berhasil</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">100%</div>
                  <div className="text-sm text-gray-600">Kepuasan Klien</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">5.0</div>
                  <div className="flex items-center justify-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
