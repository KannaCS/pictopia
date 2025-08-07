"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

export function Gallery() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Sample gallery data - in real implementation, these would be actual images
  const galleryItems = [
    {
      id: 1,
      title: "Wedding Photobox",
      category: "Wedding",
      description: "Photobox elegan untuk momen sakral pernikahan",
      image: "/api/placeholder/600/400?text=Wedding+Photobox",
      features: ["Backdrop custom", "Print instan", "Album digital"]
    },
    {
      id: 2,
      title: "Corporate Event",
      category: "Corporate",
      description: "Photobox profesional untuk acara perusahaan",
      image: "/api/placeholder/600/400?text=Corporate+Event",
      features: ["Branding custom", "Logo perusahaan", "Laporan lengkap"]
    },
    {
      id: 3,
      title: "Birthday Party",
      category: "Party",
      description: "Photobox seru untuk ulang tahun dan pesta",
      image: "/api/placeholder/600/400?text=Birthday+Party",
      features: ["Tema menarik", "Props lucu", "Filter instagram"]
    },
    {
      id: 4,
      title: "Festival Event",
      category: "Festival",
      description: "Photobox untuk festival dan event besar",
      image: "/api/placeholder/600/400?text=Festival+Event",
      features: ["Kapasitas tinggi", "Teknologi canggih", "Backup power"]
    },
    {
      id: 5,
      title: "Exhibition Booth",
      category: "Exhibition",
      description: "Photobox untuk pameran dan exhibition",
      image: "/api/placeholder/600/400?text=Exhibition+Booth",
      features: ["Setup cepat", "Tim support", "Monitoring real-time"]
    },
    {
      id: 6,
      title: "Graduation Ceremony",
      category: "Graduation",
      description: "Photobox untuk wisuda dan acara akademik",
      image: "/api/placeholder/600/400?text=Graduation+Ceremony",
      features: ["Tema akademik", "Print berkualitas", "Album digital"]
    }
  ];

  const categories = ["All", "Wedding", "Corporate", "Party", "Festival", "Exhibition", "Graduation"];

  useEffect(() => {
    if (galleryRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(
                ".gallery-item",
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }
              );
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(galleryRef.current);
      return () => observer.disconnect();
    }
  }, []);

  const filteredItems = activeIndex === 0 
    ? galleryItems 
    : galleryItems.filter(item => item.category === categories[activeIndex]);

  return (
    <section id="gallery" ref={galleryRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Galeri Photobox
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Lihat berbagai photobox kami yang telah melayani berbagai jenis event 
            dengan hasil yang memukau
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={category}
              onClick={() => setActiveIndex(index)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeIndex === index
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="gallery-item group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-blue-600 font-semibold">{item.title}</p>
                  </div>
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg font-medium hover:bg-white/30 transition-all duration-300">
                    Lihat Detail
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-sm text-gray-500">#{item.id.toString().padStart(3, '0')}</span>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 mb-4">
                  {item.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {item.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Tertarik dengan photobox kami? Hubungi kami untuk konsultasi lebih lanjut
          </p>
          <a
            href="https://wa.me/6281234567890?text=Halo! Saya tertarik melihat galeri photobox Pictopia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Konsultasi WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
