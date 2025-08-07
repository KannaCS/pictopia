"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Camera, Sparkles, Users, ArrowRight, Play } from "lucide-react";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading state
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (heroRef.current && isLoaded) {
      const tl = gsap.timeline();
      
      // Background animations
      gsap.fromTo(
        ".bg-blob",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 0.1, duration: 2, ease: "power2.out", stagger: 0.3 }
      );
      
      // Main content animations
      tl.fromTo(
        ".hero-title",
        { opacity: 0, y: 80, rotationX: 15 },
        { opacity: 1, y: 0, rotationX: 0, duration: 1.2, ease: "power3.out" }
      )
        .fromTo(
          ".hero-subtitle",
          { opacity: 0, y: 40, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, scale: 0.8, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(1.7)", stagger: 0.1 },
          "-=0.4"
        )
        .fromTo(
          ".hero-features",
          { opacity: 0, y: 40, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out", stagger: 0.15 },
          "-=0.3"
        )
        .fromTo(
          ".scroll-indicator",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.2"
        );

      // Floating animation for sparkles
      gsap.to(".sparkle-icon", {
        y: -10,
        duration: 2,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      });
    }
  }, [isLoaded]);

  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: target, offsetY: 80 },
        ease: "power3.inOut"
      });
    }
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Halo! Saya tertarik dengan layanan photobox Pictopia. Bisa konsultasi lebih lanjut?");
    window.open(`https://wa.me/6281234567890?text=${message}`, '_blank');
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-yellow-50 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="bg-blob absolute top-20 left-20 w-32 h-32 bg-blue-200 rounded-full blur-3xl"></div>
        <div className="bg-blob absolute bottom-20 right-20 w-40 h-40 bg-yellow-200 rounded-full blur-3xl"></div>
        <div className="bg-blob absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-blue-100 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="hero-title text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Sewa Photobox{" "}
            <span className="text-blue-600 relative inline-block">
              Profesional
              <Sparkles className="sparkle-icon absolute -top-4 -right-4 w-8 h-8 text-yellow-500" />
            </span>
          </h1>

          {/* Subheadline */}
          <p className="hero-subtitle text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Buat momen tak terlupakan dengan photobox berkualitas tinggi untuk 
            wedding, corporate event, festival, dan acara spesial Anda
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#booking"
              onClick={(e) => handleCTAClick(e, "booking")}
              className="group bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
              aria-label="Pesan photobox sekarang"
            >
              Pesan Sekarang
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
            <button
              onClick={handleWhatsAppClick}
              className="group bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
              aria-label="Konsultasi via WhatsApp"
            >
              <Camera className="w-5 h-5" />
              Konsultasi WhatsApp
            </button>
            <button
              onClick={() => {
                const gallery = document.getElementById('gallery');
                if (gallery) {
                  gsap.to(window, {
                    duration: 1.2,
                    scrollTo: { y: gallery, offsetY: 80 },
                    ease: "power3.inOut"
                  });
                }
              }}
              className="group bg-white text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2 border border-gray-200"
              aria-label="Lihat galeri photobox"
            >
              <Play className="w-5 h-5" />
              Lihat Galeri
            </button>
          </div>

          {/* Features */}
          <div className="hero-features grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="group flex flex-col items-center text-center p-6 rounded-xl hover:bg-white/50 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors duration-200 group-hover:scale-110">
                <Camera className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Kualitas Premium
              </h3>
              <p className="text-gray-600">
                Photobox dengan teknologi terbaru dan hasil foto berkualitas tinggi
              </p>
            </div>

            <div className="group flex flex-col items-center text-center p-6 rounded-xl hover:bg-white/50 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-yellow-200 transition-colors duration-200 group-hover:scale-110">
                <Sparkles className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Layanan Lengkap
              </h3>
              <p className="text-gray-600">
                Setup, operator, dan maintenance selama acara berlangsung
              </p>
            </div>

            <div className="group flex flex-col items-center text-center p-6 rounded-xl hover:bg-white/50 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors duration-200 group-hover:scale-110">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Berpengalaman
              </h3>
              <p className="text-gray-600">
                Telah melayani ratusan event dengan kepuasan pelanggan 100%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <button
          onClick={() => {
            const services = document.getElementById('services');
            if (services) {
              gsap.to(window, {
                duration: 1.2,
                scrollTo: { y: services, offsetY: 80 },
                ease: "power3.inOut"
              });
            }
          }}
          className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center items-start pt-2 hover:border-blue-500 transition-colors duration-200 group"
          aria-label="Scroll to services section"
        >
          <div className="w-1 h-3 bg-gray-400 rounded-full group-hover:bg-blue-500 transition-colors duration-200 animate-pulse"></div>
        </button>
      </div>
    </section>
  );
}
