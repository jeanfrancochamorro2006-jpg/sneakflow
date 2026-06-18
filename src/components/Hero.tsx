"use client";

import Link from "next/link";
import Image from "next/image";
import { MessageCircle, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden bg-gradient-to-b from-[#08090b] via-[#090a0d] to-[#0c0d11]">
      {/* Decorative Grid and Blur Orbs */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,75,75,0.08),rgba(255,255,255,0))]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Big Bold Retro Text (col-span-7 to avoid collision) */}
          <div className="lg:col-span-7 space-y-8 text-left z-10">
            <div className="space-y-4">
              <span className="inline-block px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-[10px] tracking-widest uppercase font-tech animate-pulse">
                Colección Exclusiva 2026
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-heading font-black tracking-tight text-white leading-none uppercase">
                VELOCIDAD<span className="text-primary">.</span><br />
                ESTILO<span className="text-primary">.</span><br />
                MOVIMIENTO<span className="text-primary">.</span>
              </h1>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 max-w-lg leading-relaxed font-semibold">
              Creadas para quienes no eligen entre el máximo rendimiento y el estilo de calle. Modelos exclusivos importados con tecnología avanzada.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/productos"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-200 text-black px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-white/5 cursor-pointer"
              >
                Ver Colección
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/51999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-light hover:bg-gray-800 text-white border border-card-border px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                WhatsApp
              </a>
            </div>

            {/* Slider / Steps indicators */}
            <div className="flex items-center gap-4 text-xs font-tech font-bold uppercase tracking-widest text-gray-600 pt-8">
              <span className="text-white">01</span>
              <div className="w-16 h-[1px] bg-white/25 relative">
                <div className="absolute left-0 top-0 h-full w-1/3 bg-primary" />
              </div>
              <span>02</span>
              <span>03</span>
            </div>
          </div>

          {/* Right Column: Generated Campaign Athlete Model (col-span-5 to leave room) */}
          <div className="lg:col-span-5 relative flex justify-center items-center h-full">
            {/* Abstract decorative geometric borders */}
            <div className="absolute -inset-4 border border-white/5 rounded-[40px] pointer-events-none -z-10" />
            <div className="absolute w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] bg-primary/5 rounded-full filter blur-3xl pointer-events-none -z-10" />

            <div className="relative w-full aspect-[4/5] sm:max-w-[380px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/80">
              <Image
                src="/images/hero_model.png"
                alt="SneakFlow Premium Campaign Model"
                fill
                priority
                className="object-cover select-none"
              />
            </div>

            {/* Vertical technical badges inside the container */}
            <div className="hidden xl:flex flex-col gap-10 absolute -right-16 top-1/2 -translate-y-1/2 z-10 border-l border-white/10 pl-6">
              <div className="flex flex-col">
                <span className="text-[11px] font-heading font-bold text-white uppercase tracking-wider">Materiales</span>
                <span className="text-[9px] text-gray-500 font-semibold uppercase mt-0.5">Innovadores</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-heading font-bold text-white uppercase tracking-wider">Tecnología</span>
                <span className="text-[9px] text-gray-500 font-semibold uppercase mt-0.5">De Velocidad</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-heading font-bold text-white uppercase tracking-wider">Confort</span>
                <span className="text-[9px] text-gray-500 font-semibold uppercase mt-0.5">Para el día a día</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
