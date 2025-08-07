"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Camera, Heart, Users, Zap, Shield, Clock, ArrowRight, Star } from "lucide-react";

export function Services() {
  const servicesRef = useRef<HTMLDivElement>(null);
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  useEffect(() => {
    if (servicesRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(
                ".service-card",
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power3.out" }
              );
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(servicesRef.current);
      return () => observer.disconnect();
    }
  }, []);

  const services = [
    {
      icon: Camera,
      title: "Wedding Photobox",
      description: "Photobox elegan untuk momen sakral pernikahan Anda dengan backdrop yang dapat disesuaikan dengan tema wedding.",
      features: ["Backdrop custom", "Print instan", "Album digital", "Operator profesional"],
      price: "Mulai Rp 2.500.000",
      rating: 5
    },
    {
      icon: Users,
      title: "Corporate Event",
      description: "Photobox untuk acara perusahaan, seminar, dan gathering dengan branding yang sesuai dengan identitas perusahaan.",
      features: ["Branding custom", "Logo perusahaan", "Laporan lengkap", "Setup cepat"],
      price: "Mulai Rp 3.000.000",
      rating: 5
    },
    {
      icon: Heart,
      title: "Birthday & Party",
      description: "Photobox seru untuk ulang tahun, anniversary, dan pesta dengan tema yang menarik dan menyenangkan.",
      features: ["Tema menarik", "Props lucu", "Filter instagram", "Share langsung"],
      price: "Mulai Rp 1.500.000",
      rating: 5
    },
    {
      icon: Zap,
      title: "Festival & Exhibition",
      description: "Photobox untuk festival, pameran, dan event besar dengan kapasitas tinggi dan teknologi canggih.",
      features: ["Kapasitas tinggi", "Teknologi canggih", "Backup power", "Tim support"],
      price: "Mulai Rp 4.000.000",
      rating: 5
    }
  ];

  const advantages = [
    {
      icon: Shield,
      title: "Terpercaya",
      description: "Telah melayani ratusan event dengan kepuasan pelanggan 100%"
    },
    {
      icon: Clock,
      title: "Tepat Waktu",
      description: "Setup cepat dan siap tepat waktu sesuai jadwal acara Anda"
    },
    {
      icon: Zap,
      title: "Teknologi Terbaru",
      description: "Menggunakan photobox dengan teknologi terbaru dan hasil foto berkualitas tinggi"
    },
    {
      icon: Users,
      title: "Tim Profesional",
      description: "Operator berpengalaman yang siap membantu dan memastikan acara berjalan lancar"
    }
  ];

  const handleServiceClick = (serviceTitle: string) => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" ref={servicesRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Layanan Kami
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Berbagai jenis photobox untuk memenuhi kebutuhan event Anda dengan 
            kualitas terbaik dan layanan profesional
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className={`service-card bg-white rounded-xl p-6 shadow-lg transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer group ${
                hoveredService === index ? 'ring-2 ring-blue-500' : ''
              }`}
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
              onClick={() => handleServiceClick(service.title)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleServiceClick(service.title);
                }
              }}
              aria-label={`Pesan ${service.title}`}
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-200">
                <service.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-200">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {service.description}
              </p>
              <ul className="space-y-2 mb-4">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  {[...Array(service.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-blue-600">{service.price}</span>
              </div>
              <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-200">
                Pesan Sekarang
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </div>
          ))}
        </div>

        {/* Advantages Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Mengapa Memilih Pictopia?
            </h3>
            <p className="text-lg text-gray-600">
              Kami berkomitmen memberikan layanan terbaik dengan berbagai keunggulan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="text-center group p-6 rounded-xl hover:bg-gray-50 transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-xl">
                  <advantage.icon className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                  {advantage.title}
                </h4>
                <p className="text-gray-600">
                  {advantage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
