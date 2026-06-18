"use client";

import Image from "next/image";
import { User, Calendar, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { blogPosts } from "@/data/blog";

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Revista SneakFlow
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-dark tracking-tight">
            Últimas Entradas del Blog
          </p>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 mt-4 font-medium">
            Entérate de los mejores consejos de limpieza, guías de estilo y las últimas novedades del mundo de los sneakers.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-transparent hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300 h-full"
            >
              {/* Blog Image Container */}
              <div className="relative w-full aspect-[16/10] bg-light overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-w-7xl) 25vw, (max-w-md) 50vw, 100vw"
                />
                <span className="absolute top-4 left-4 z-10 bg-dark text-white text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>

              {/* Info Content */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Meta details */}
                <div className="flex items-center gap-4 text-gray-400 text-xs font-bold mb-3">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                </div>

                <h3 className="text-base font-black text-dark leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-500 text-xs mt-3 font-medium line-clamp-3 leading-relaxed flex-grow">
                  {post.excerpt}
                </p>

                {/* Read More button */}
                <div className="pt-5 mt-5 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-dark group-hover:text-primary transition-colors">
                    Leer Artículo
                  </span>
                  <div className="w-8 h-8 rounded-full bg-light group-hover:bg-primary group-hover:text-white flex items-center justify-center text-dark transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
