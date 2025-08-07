"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Page load animations
    const tl = gsap.timeline();
    
    tl.fromTo(
      logoRef.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }
    )
    .fromTo(
      ".nav-item",
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" },
      "-=0.4"
    )
    .fromTo(
      ".cta-button",
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
      "-=0.3"
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen && mobileMenuRef.current) {
      // Mobile menu open animation
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, height: 0 },
        { opacity: 1, height: "auto", duration: 0.4, ease: "power3.out" }
      );
      
      gsap.fromTo(
        ".mobile-nav-item",
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.1, ease: "power3.out" }
      );
    } else if (!isMenuOpen && mobileMenuRef.current) {
      // Mobile menu close animation
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        height: 0,
        duration: 0.3,
        ease: "power3.in"
      });
    }
  }, [isMenuOpen]);

  const handleNavClick = (targetId: string) => {
    const target = document.getElementById(targetId);
    if (target) {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: target, offsetY: 80 },
        ease: "power3.inOut"
      });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div ref={logoRef} className="flex items-center space-x-2">
            <Image
              src="/pictopia.webp"
              alt="Pictopia Logo"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <span className="text-xl font-bold text-gray-900">Pictopia</span>
          </div>

          {/* Desktop Navigation */}
          <nav ref={navRef} className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="nav-item text-gray-700 hover:text-blue-600 transition-colors relative group"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("home");
              }}
            >
              Beranda
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a
              href="#services"
              className="nav-item text-gray-700 hover:text-blue-600 transition-colors relative group"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("services");
              }}
            >
              Layanan
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a
              href="#gallery"
              className="nav-item text-gray-700 hover:text-blue-600 transition-colors relative group"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("gallery");
              }}
            >
              Galeri
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a
              href="#testimonials"
              className="nav-item text-gray-700 hover:text-blue-600 transition-colors relative group"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("testimonials");
              }}
            >
              Testimoni
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a
              href="#booking"
              className="cta-button bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("booking");
              }}
            >
              Pesan Sekarang
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div ref={mobileMenuRef} className="md:hidden mt-4 pb-4 border-t border-gray-200 overflow-hidden">
            <div className="flex flex-col space-y-4 pt-4">
              <a
                href="#home"
                className="mobile-nav-item text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => {
                  setIsMenuOpen(false);
                  handleNavClick("home");
                }}
              >
                Beranda
              </a>
              <a
                href="#services"
                className="mobile-nav-item text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => {
                  setIsMenuOpen(false);
                  handleNavClick("services");
                }}
              >
                Layanan
              </a>
              <a
                href="#gallery"
                className="mobile-nav-item text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => {
                  setIsMenuOpen(false);
                  handleNavClick("gallery");
                }}
              >
                Galeri
              </a>
              <a
                href="#testimonials"
                className="mobile-nav-item text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => {
                  setIsMenuOpen(false);
                  handleNavClick("testimonials");
                }}
              >
                Testimoni
              </a>
              <a
                href="#booking"
                className="mobile-nav-item bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center"
                onClick={() => {
                  setIsMenuOpen(false);
                  handleNavClick("booking");
                }}
              >
                Pesan Sekarang
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
