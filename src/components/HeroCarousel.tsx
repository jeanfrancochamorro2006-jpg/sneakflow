"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BannerSlide {
  id: number;
  title: string;
  subtitle: string;
  offerText: string;
  image: string;
  buttonText: string;
  buttonHref: string;
}

const slides: BannerSlide[] = [
  {
    id: 1,
    title: "Nueva Colección Urbana",
    subtitle: "Descubre siluetas exclusivas diseñadas para marcar tendencia con máxima comodidad diaria.",
    offerText: "Lanzamientos del Mes",
    image: "/images/hero-sneaker.png",
    buttonText: "Ver Catálogo",
    buttonHref: "/productos"
  },
  {
    id: 2,
    title: "Ofertas Exclusivas de Temporada",
    subtitle: "Consigue tus siluetas deportivas favoritas con descuentos de hasta el 20% por tiempo limitado.",
    offerText: "Hasta 20% de Descuento",
    image: "/images/products/product-1.png",
    buttonText: "Ver Ofertas",
    buttonHref: "/productos?filter=Oferta"
  },
  {
    id: 3,
    title: "Comodidad para Cada Paso",
    subtitle: "Calzado casual premium fabricado con los mejores materiales sostenibles para tu día a día.",
    offerText: "Materiales Sostenibles",
    image: "/images/products/product-4.png",
    buttonText: "Explorar Casual",
    buttonHref: "/productos?category=Casual"
  }
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full h-[450px] sm:h-[520px] md:h-[580px] bg-light mt-20 overflow-hidden flex items-center">
      {/* Slides Container */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="wait">
          {slides.map((slide, index) => {
            if (index !== currentSlide) return null;
            return (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center px-4 sm:px-8 md:px-12 lg:px-20 max-w-7xl mx-auto"
              >
                {/* Text Panel */}
                <div className="flex flex-col space-y-4 sm:space-y-5 text-center lg:text-left z-10">
                  <span className="inline-block self-center lg:self-start px-3.5 py-1 text-[11px] font-black tracking-widest text-primary bg-primary/10 rounded-full uppercase">
                    {slide.offerText}
                  </span>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-dark leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-gray-500 text-sm sm:text-base max-w-lg mx-auto lg:mx-0 font-medium leading-relaxed">
                    {slide.subtitle}
                  </p>
                  
                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3.5 pt-2 justify-center lg:justify-start">
                    <Link
                      href={slide.buttonHref}
                      className="inline-flex items-center justify-center gap-2 bg-dark hover:bg-dark/95 text-white font-bold py-3 px-7 rounded-xl text-sm shadow-md transition-all transform hover:-translate-y-0.5"
                    >
                      {slide.buttonText}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href="https://wa.me/51999999999"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold py-3 px-7 rounded-xl text-sm shadow-md transition-all transform hover:-translate-y-0.5"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      Comprar por WhatsApp
                    </a>
                  </div>
                </div>

                {/* Graphic Image Panel */}
                <div className="relative h-full hidden lg:flex justify-center items-center">
                  <div className="absolute w-[340px] h-[340px] bg-white rounded-full shadow-inner pointer-events-none -z-10" />
                  <motion.div
                    initial={{ y: 15, scale: 0.9, opacity: 0 }}
                    animate={{ y: 0, scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 70, delay: 0.1 }}
                    className="relative w-[360px] h-[360px]"
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.12)]"
                      priority
                    />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 z-20 w-10 h-10 rounded-full bg-white/70 hover:bg-white hover:shadow flex items-center justify-center text-dark transition-all border border-gray-100"
        aria-label="Slide anterior"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 z-20 w-10 h-10 rounded-full bg-white/70 hover:bg-white hover:shadow flex items-center justify-center text-dark transition-all border border-gray-100"
        aria-label="Siguiente slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Indicators */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-1.5 rounded-full transition-all ${
              currentSlide === i ? "w-6 bg-primary" : "w-1.5 bg-gray-300"
            }`}
            aria-label={`Ir al slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
