"use client";

import { MessageCircle, Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section id="contacto" className="py-24 bg-dark relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full filter blur-[100px] pointer-events-none -z-1" />
      <div className="absolute -bottom-10 -left-10 w-[300px] h-[300px] bg-primary/10 rounded-full filter blur-[80px] pointer-events-none -z-1" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none -z-1" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary font-bold text-xs uppercase tracking-widest mb-6"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          Atención Inmediata
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-6 leading-tight max-w-2xl"
        >
          Encuentra tu próximo <br />
          <span className="text-primary">par favorito.</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-base sm:text-lg max-w-xl mb-10 font-medium"
        >
          Habla con un asesor en tiempo real, resuelve tus dudas sobre tallas e inventario, y recibe atención inmediata.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <a
            href="https://wa.me/51999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-hover text-white text-base sm:text-lg font-black px-8 py-4 sm:px-10 sm:py-5 rounded-full shadow-2xl shadow-primary/20 hover:shadow-primary/35 transition-all transform hover:-translate-y-1"
          >
            <MessageCircle className="w-6 h-6 fill-current" />
            Contactar por WhatsApp
            <ArrowRight className="w-5 h-5 ml-1" />
          </a>
        </motion.div>

        {/* Micro copy */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-xs text-gray-500 font-bold mt-4 tracking-wide"
        >
          Normalmente respondemos en menos de 5 minutos
        </motion.p>

      </div>
    </section>
  );
}
