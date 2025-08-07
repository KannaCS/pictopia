"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export function Testimonials() {
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah & Ahmad",
      event: "Wedding",
      rating: 5,
      text: "Photobox Pictopia benar-benar membuat wedding kami menjadi lebih spesial! Hasil fotonya bagus, operatornya ramah dan profesional. Semua tamu senang dengan photobox ini.",
      avatar: "SA"
    },
    {
      id: 2,
      name: "PT Maju Bersama",
      event: "Corporate Event",
      rating: 5,
      text: "Untuk event perusahaan kami, Pictopia memberikan layanan yang sangat memuaskan. Setup cepat, branding sesuai dengan identitas perusahaan, dan hasil foto berkualitas tinggi.",
      avatar: "MB"
    },
    {
      id: 3,
      name: "Diana Putri",
      event: "Birthday Party",
      rating: 5,
      text: "Photobox untuk ulang tahun anak saya sangat seru! Tema yang menarik, props yang lucu, dan semua anak-anak senang sekali. Terima kasih Pictopia!",
      avatar: "DP"
    },
    {
      id: 4,
      name: "Festival Jakarta",
      event: "Festival",
      rating: 5,
      text: "Untuk festival kami yang dihadiri ribuan pengunjung, Pictopia berhasil memberikan layanan photobox yang stabil dan berkualitas. Tim support sangat membantu.",
      avatar: "FJ"
    },
    {
      id: 5,
      name: "Universitas Indonesia",
      event: "Graduation",
      rating: 5,
      text: "Photobox untuk wisuda mahasiswa kami berjalan dengan lancar. Hasil foto bagus, setup tepat waktu, dan operator sangat profesional. Sangat direkomendasikan!",
      avatar: "UI"
    }
  ];

  useEffect(() => {
    if (testimonialsRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(
                ".testimonial-card",
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power3.out" }
              );
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(testimonialsRef.current);
      return () => observer.disconnect();
    }
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" ref={testimonialsRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Testimoni Klien
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dengarkan pengalaman klien kami yang telah menggunakan layanan photobox Pictopia
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="testimonial-card bg-white rounded-2xl p-8 md:p-12 shadow-lg relative">
            <Quote className="absolute top-8 right-8 w-12 h-12 text-blue-100" />
            
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                {testimonials[currentIndex].avatar}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {testimonials[currentIndex].name}
                </h3>
                <p className="text-gray-600">{testimonials[currentIndex].event}</p>
              </div>
            </div>

            <div className="flex items-center mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, index) => (
                <Star key={index} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>

            <blockquote className="text-lg text-gray-700 leading-relaxed">
              "{testimonials[currentIndex].text}"
            </blockquote>

            {/* Navigation */}
            <div className="flex justify-center mt-8 space-x-4">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? "bg-blue-600" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="testimonial-card bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.event}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, starIndex) => (
                  <Star key={starIndex} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              <blockquote className="text-gray-700 text-sm leading-relaxed">
                "{testimonial.text}"
              </blockquote>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600">Event Berhasil</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-gray-600">Kepuasan Klien</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
            <div className="text-gray-600">Perusahaan</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">5.0</div>
            <div className="text-gray-600">Rating Rata-rata</div>
          </div>
        </div>
      </div>
    </section>
  );
}
