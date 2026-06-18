"use client";

import Image from "next/image";
import { CheckCircle2, History, Target, Compass } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const metrics = [
    { value: "+10,000", label: "Clientes Felices" },
    { value: "+5,000", label: "Pedidos Entregados" },
    { value: "98%", label: "Tasa de Satisfacción" },
  ];

  const values = [
    {
      icon: History,
      title: "Nuestra Historia",
      text: "Nacimos de la pasión por el coleccionismo urbano, buscando tender puentes entre la moda global de zapatillas exclusivas y la comodidad diaria de nuestros clientes locales."
    },
    {
      icon: Target,
      title: "Misión",
      text: "Ofrecer calzado urbano premium que brinde seguridad, estilo y alta durabilidad, logrando que cada persona destaque con confianza en sus pasos diarios."
    },
    {
      icon: Compass,
      title: "Valores",
      text: "Garantizamos autenticidad 100%, puntualidad inquebrantable en despachos, honestidad total y un soporte al cliente enfocado al 100% en resolver necesidades de forma inmediata."
    }
  ];

  return (
    <section id="nosotros" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Graphic Collage / Mock Image */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Background elements */}
            <div className="absolute top-10 left-10 w-full h-full border-2 border-primary/20 rounded-3xl -z-10 transform translate-x-3 translate-y-3" />
            
            <div className="relative w-full aspect-[4/5] max-w-[400px] bg-light rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/images/products/product-8.png"
                alt="Sneakflow Premium Design"
                fill
                className="object-cover scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent flex flex-col justify-end p-8 text-white">
                <span className="text-primary font-bold text-xs uppercase tracking-wider mb-2">Original & Premium</span>
                <p className="text-2xl font-black leading-tight">Zapatillas que hablan por ti.</p>
              </div>
            </div>
          </div>

          {/* Right Column - Text Info */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
                Sobre Nosotros
              </h2>
              <h3 className="text-3xl sm:text-4xl font-black text-dark tracking-tight leading-tight">
                Impulsamos tu estilo urbano paso a paso
              </h3>
              <div className="w-16 h-1 bg-primary mt-4 rounded-full" />
            </div>

            {/* Accordion / Column values */}
            <div className="space-y-6">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div key={i} className="flex gap-4 p-5 rounded-2xl bg-light hover:bg-gray-100/80 transition-all border border-gray-100">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-dark mb-1">{v.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed font-medium">{v.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Counter Section */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-100 text-center">
              {metrics.map((metric, i) => (
                <div key={i} className="bg-light p-4 rounded-2xl border border-gray-50">
                  <span className="block text-2xl sm:text-3xl font-black text-dark">{metric.value}</span>
                  <span className="block text-[11px] sm:text-xs text-gray-500 font-bold mt-1 uppercase tracking-wider">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
