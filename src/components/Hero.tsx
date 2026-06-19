"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/SocialIcons";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    tag: "Colección Exclusiva 2026",
    title: (
      <>
        Velocidad<span className="text-primary">.</span><br />
        Estilo<span className="text-primary">.</span><br />
        Movimiento<span className="text-primary">.</span>
      </>
    ),
    description: "Creadas para quienes no eligen entre el máximo rendimiento y el estilo de calle. Modelos exclusivos importados con tecnología avanzada.",
    image: "/images/hero_model.png",
    features: [
      { title: "Materiales", subtitle: "Sintéticos Ligeros" },
      { title: "Tracción", subtitle: "Multisuperficie" },
      { title: "Diseño", subtitle: "Aerodinámico" },
    ]
  },
  {
    id: 2,
    tag: "Nueva Temporada",
    title: (
      <>
        Fuerza<span className="text-primary">.</span><br />
        Control<span className="text-primary">.</span><br />
        Impacto<span className="text-primary">.</span>
      </>
    ),
    description: "Supera tus límites con la nueva tecnología de amortiguación. Diseñadas para atletas exigentes que buscan superar sus marcas.",
    image: "/images/hero-sneaker.png",
    features: [
      { title: "Amortiguación", subtitle: "Reactiva EVA" },
      { title: "Soporte", subtitle: "Estabilizador TPU" },
      { title: "Tecnología", subtitle: "De Alto Impacto" },
    ]
  },
  {
    id: 3,
    tag: "Edición Limitada",
    title: (
      <>
        Urbano<span className="text-primary">.</span><br />
        Clásico<span className="text-primary">.</span><br />
        Único<span className="text-primary">.</span>
      </>
    ),
    description: "Siluetas atemporales que combinan con cualquier outfit. El toque final perfecto para tu estilo de todos los días en la ciudad.",
    image: "/images/running_athlete.png",
    features: [
      { title: "Estilo", subtitle: "Atemporal" },
      { title: "Acabados", subtitle: "Cuero Premium" },
      { title: "Confort", subtitle: "Para el día a día" },
    ]
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[100dvh] pt-[140px] sm:pt-32 md:pt-36 pb-4 sm:pb-10 flex items-center overflow-hidden bg-gradient-to-b from-[#08090b] via-[#090a0d] to-[#0c0d11]">
      {/* Decorative Grid and Blur Orbs */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,75,75,0.08),rgba(255,255,255,0))]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-6 lg:gap-8 items-center h-full">
          
          {/* Left Column: Big Bold Retro Text */}
          <div className="lg:col-span-7 lg:pr-8 flex flex-col justify-center text-center lg:text-left z-10 order-2 lg:order-1 mt-2 lg:mt-0">
            {/* TEXT CONTAINER */}
            <div className="flex flex-col justify-center items-center lg:items-start">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-2 sm:space-y-4 flex flex-col items-center lg:items-start"
                >
                  <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-[9px] sm:text-[10px] tracking-widest font-tech shadow-[0_0_15px_rgba(255,75,75,0.2)] animate-pulse">
                    {slides[currentSlide].tag}
                  </span>
                  
                  <h1 className="text-[12vw] sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl 2xl:text-[4.25rem] leading-[1.1] font-heading text-white drop-shadow-xl">
                    {slides[currentSlide].title}
                  </h1>
                  
                  <p className="hidden sm:block text-sm sm:text-base text-gray-400 max-w-lg leading-relaxed font-semibold">
                    {slides[currentSlide].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-row justify-center lg:justify-start gap-3 sm:gap-4 mt-3 sm:mt-6 w-full px-2 sm:px-0">
              <Link
                href="/productos"
                className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-200 text-black px-4 sm:px-8 py-3 rounded-full font-bold text-[10px] sm:text-xs tracking-widest transition-transform hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.15)] cursor-pointer"
              >
                Colección
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/51999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/50 px-4 sm:px-8 py-3 rounded-full font-bold text-[10px] sm:text-xs tracking-widest transition-all cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            {/* Minimalist Slider Indicator */}
            <div className="flex items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-4 sm:mt-10 w-full lg:max-w-sm px-4 sm:px-0">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className="group flex-1 h-1.5 py-2 relative cursor-pointer"
                  aria-label={`Go to slide ${i + 1}`}
                >
                  <div className={`absolute inset-y-0 left-0 h-1 rounded-full transition-all duration-500 w-full ${
                    currentSlide === i ? "bg-white/20" : "bg-white/5 group-hover:bg-white/10"
                  }`}>
                    {currentSlide === i && (
                      <motion.div
                        layoutId="activeSlide"
                        className="absolute left-0 top-0 h-full bg-primary rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 6, ease: "linear" }}
                      />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Generated Campaign Athlete Model */}
          <div className="lg:col-span-5 relative flex justify-center items-center w-full h-[35vh] lg:h-auto lg:min-h-[500px] order-1 lg:order-2 mt-2 lg:mt-0">
            {/* Abstract decorative geometric borders */}
            <div className="absolute -inset-2 sm:-inset-4 border border-white/5 rounded-[30px] sm:rounded-[40px] pointer-events-none -z-10" />
            <div className="absolute w-[200px] h-[200px] sm:w-[450px] sm:h-[450px] bg-primary/10 rounded-full filter blur-[60px] sm:blur-[100px] pointer-events-none -z-10 transition-colors duration-1000" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.85, filter: "blur(15px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(15px)" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-[220px] sm:max-w-[380px] aspect-[4/5] rounded-2xl sm:rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                <Image
                  src={slides[currentSlide].image}
                  alt={`SneakFlow Campaign ${currentSlide + 1}`}
                  fill
                  priority
                  className="object-cover select-none transition-transform duration-10000 group-hover:scale-110"
                />
              </motion.div>
            </AnimatePresence>

            {/* Vertical technical badges inside the container - Hidden on mobile */}
            <div className="hidden xl:flex flex-col gap-10 absolute -right-16 top-1/2 -translate-y-1/2 z-20 border-l border-white/10 pl-6 h-[250px] justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, staggerChildren: 0.1 }}
                  className="flex flex-col gap-10"
                >
                  {slides[currentSlide].features.map((feature, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: 20 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      transition={{ delay: 0.2 + (idx * 0.1) }} 
                      className="flex flex-col"
                    >
                      <span className="text-2xl font-heading text-white tracking-wide">{feature.title}</span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{feature.subtitle}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
