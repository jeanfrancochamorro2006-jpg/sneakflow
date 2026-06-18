"use client";

import { Headphones, Truck, Award, RefreshCw, Lock, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const servicesList = [
    {
      icon: Headphones,
      title: "Atención Personalizada",
      description: "Asesores expertos listos para ayudarte a elegir tu talla exacta y responder cualquier duda por WhatsApp."
    },
    {
      icon: Truck,
      title: "Entrega Rápida",
      description: "Envíos veloces y garantizados a nivel nacional con embalaje reforzado para cuidar tus cajas."
    },
    {
      icon: Award,
      title: "Garantía de Calidad",
      description: "Todas nuestras zapatillas pasan por una rigurosa inspección de calidad antes de salir a despacho."
    },
    {
      icon: RefreshCw,
      title: "Catálogo Actualizado",
      description: "Renovamos nuestro stock semanalmente para ofrecerte los últimos lanzamientos de la moda global."
    },
    {
      icon: Lock,
      title: "Compra Segura",
      description: "Pagos 100% seguros a contraentrega o transferencias bancarias verificadas de inmediato."
    },
    {
      icon: Sparkles,
      title: "Soporte Postventa",
      description: "Te acompañamos después de tu compra para cambios de talla o cualquier consulta de mantenimiento."
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  } as const;

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80 }
    }
  } as const;

  return (
    <section id="servicios" className="py-24 bg-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Nuestros Valores
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-dark tracking-tight">
            Servicios Exclusivos
          </p>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 mt-4 font-medium">
            Trabajamos arduamente para ofrecerte una experiencia de compra fluida, transparente y de primer nivel.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {servicesList.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white p-8 rounded-3xl border border-gray-100/50 hover:shadow-xl hover:shadow-gray-200/50 transition-all flex flex-col group"
              >
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-black text-dark mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed font-medium">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
