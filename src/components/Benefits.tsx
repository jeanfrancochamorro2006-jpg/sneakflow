"use client";

import { Award, Gem, Zap, UserCheck, Flame, Compass } from "lucide-react";
import { motion } from "framer-motion";

export default function Benefits() {
  const benefitsList = [
    {
      icon: Award,
      title: "Productos Originales",
      description: "Garantizamos autenticidad al 100% en todas nuestras marcas y modelos importados."
    },
    {
      icon: Gem,
      title: "Calidad Premium",
      description: "Materiales premium seleccionados para ofrecerte calzado de alta durabilidad y resistencia."
    },
    {
      icon: Zap,
      title: "Envíos Rápidos",
      description: "Despachamos tu pedido en tiempo récord con seguimiento personalizado hasta tu puerta."
    },
    {
      icon: UserCheck,
      title: "Soporte Especializado",
      description: "Especialistas en calzado que te guiarán en cada parte del proceso de compra."
    },
    {
      icon: Compass,
      title: "Tendencias Actuales",
      description: "Estamos al día con los últimos drops mundiales para que siempre vistas a la moda."
    },
    {
      icon: Flame,
      title: "Atención Inmediata",
      description: "Respondemos en minutos para que concretes tu pedido sin esperas innecesarias."
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-dark tracking-tight">
            Nuestros Beneficios
          </p>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 mt-4 font-medium">
            No solo vendemos calzado, ofrecemos un servicio excepcional respaldado por beneficios reales y medibles.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefitsList.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="bg-light p-8 rounded-3xl border border-gray-100 flex items-start gap-5 group hover:bg-dark hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-dark/10"
              >
                {/* Icon Box */}
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm shadow-gray-200/50">
                  <Icon className="w-6 h-6" />
                </div>
                
                <div className="flex flex-col space-y-2">
                  <h3 className="text-lg font-black text-dark group-hover:text-white transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-medium group-hover:text-gray-300 transition-colors duration-300">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
