"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  // Responsive items count
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - visibleCount : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev >= testimonials.length - visibleCount ? 0 : prev + 1
    );
  };

  // Auto-play timer
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [visibleCount]);

  const activeTestimonials = testimonials.slice(
    currentIndex,
    currentIndex + visibleCount
  );

  // In case bounds overflow due to resizing
  useEffect(() => {
    if (currentIndex > testimonials.length - visibleCount) {
      setCurrentIndex(Math.max(0, testimonials.length - visibleCount));
    }
  }, [visibleCount]);

  return (
    <section className="py-24 bg-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-16 gap-6 md:gap-0">
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <span className="text-xs font-bold tracking-widest text-primary mb-3 block font-tech">Opiniones de Clientes</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-dark tracking-tight leading-none">
              Lo que dicen de nosotros
            </h2>
            <div className="w-16 h-1 bg-primary mt-4 rounded-full" />
          </div>
          
          {/* Navigation Controls */}
          <div className="flex gap-3 mt-6 md:mt-0">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-white hover:bg-primary border border-gray-100 hover:text-white flex items-center justify-center transition-all shadow-sm focus:outline-none"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-white hover:bg-primary border border-gray-100 hover:text-white flex items-center justify-center transition-all shadow-sm focus:outline-none"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Window */}
        <div className="relative">
          <div className="overflow-hidden py-4 px-2">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {activeTestimonials.map((t) => {
                  // Generate clean initials for avatar
                  const initials = t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .substring(0, 2);

                  return (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.4 }}
                      className="bg-white p-8 rounded-3xl border border-gray-100 flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 relative h-full group"
                    >
                      <Quote className="absolute top-6 right-8 w-10 h-10 text-primary/5 group-hover:text-primary/10 transition-colors" />

                      {/* Stars */}
                      <div className="flex gap-1 mb-5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < t.stars
                                ? "fill-primary text-primary"
                                : "text-gray-200"
                            }`}
                          />
                        ))}
                      </div>

                      {/* Comment */}
                      <p className="text-text text-sm leading-relaxed font-medium mb-6 italic flex-grow">
                        "{t.comment}"
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center gap-4 border-t border-gray-100 pt-5">
                        {/* Custom Premium Initials-Based Avatar */}
                        <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-sm shadow-inner">
                          {initials}
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-dark">
                            {t.name}
                          </h4>
                          <p className="text-xs text-gray-400 font-bold">
                            {t.role}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-10">
            {[...Array(testimonials.length - visibleCount + 1)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  currentIndex === i ? "w-6 bg-primary" : "w-2 bg-gray-200"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
