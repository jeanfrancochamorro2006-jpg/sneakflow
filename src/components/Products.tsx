"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { products, Product } from "@/data/products";

export default function Products() {
  const [activeFilter, setActiveFilter] = useState<string>("Todos");

  const categories = ["Todos", "Sport", "Urban", "Casual", "Retro"];

  const filteredProducts = activeFilter === "Todos"
    ? products
    : products.filter(p => p.category === activeFilter);

  // Encode URL message for WhatsApp
  const getWhatsAppLink = (productName: string) => {
    const message = `Hola, quiero información sobre las zapatillas ${productName}`;
    return `https://wa.me/51999999999?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="productos" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Nuestro Catálogo
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-dark tracking-tight">
            Productos Destacados
          </p>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 mt-4 font-medium">
            Zapatillas originales con diseños exclusivos e importadas bajo los más altos estándares de calidad. ¡Haz clic para consultar tu talla hoy!
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeFilter === category
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "bg-light text-text hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.id}
                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-transparent hover:shadow-2xl hover:shadow-gray-200/80 transition-all duration-300 relative h-full"
              >
                {/* Badge Tag */}
                {product.tag && (
                  <span className="absolute top-4 left-4 z-10 bg-primary text-white text-[10px] uppercase font-black tracking-wider px-3 py-1 rounded-full shadow-sm">
                    {product.tag}
                  </span>
                )}

                {/* Product Image */}
                <div className="relative w-full aspect-square bg-light flex items-center justify-center p-6 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-100/50 to-transparent pointer-events-none" />
                  <div className="relative w-full h-full transform group-hover:scale-110 transition-transform duration-500 ease-out">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)]"
                      sizes="(max-w-7xl) 25vw, (max-w-md) 50vw, 100vw"
                    />
                  </div>
                </div>

                {/* Info Container */}
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs text-primary font-bold tracking-widest uppercase">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-black text-dark mt-1 line-clamp-1 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-xs mt-2 font-medium line-clamp-2 leading-relaxed flex-grow">
                    {product.description}
                  </p>

                  {/* Pricing */}
                  <div className="flex items-center gap-3 mt-4 mb-5">
                    <span className="text-2xl font-black text-dark">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 font-semibold line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* Action Button */}
                  <a
                    href={getWhatsAppLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-dark hover:bg-primary text-white hover:text-white font-bold py-3 px-4 rounded-2xl tracking-wide transition-all transform group-hover:translate-y-0 text-sm shadow-md hover:shadow-primary/20"
                  >
                    <MessageCircle className="w-4.5 h-4.5 fill-current" />
                    Consultar por WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
