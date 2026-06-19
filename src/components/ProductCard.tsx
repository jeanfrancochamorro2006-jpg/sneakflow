"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingBag } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

const getTagline = (category: string) => {
  switch (category) {
    case 'Sport': return 'Desempeño y Velocidad';
    case 'Urban': return 'Estilo Callejero Puro';
    case 'Casual': return 'Elegancia Diaria';
    case 'Retro': return 'Esencia de los 80s';
    default: return 'Edición Premium';
  }
};

// Diagonal accent (brand red for every card)
const ACCENT = '#ff4b4b';
const LIGHT_TONE = '#f2ecee';

const renderBrandLogo = (brandName: string) => {
  const b = brandName.toLowerCase();
  if (b.includes("nike")) {
    return (
      <svg className="w-4.5 h-4.5 text-black" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.575 6.953c-.347.802-1.42 2.146-3.22 4.03-1.85 1.93-3.666 3.255-5.446 3.974-1.636.666-2.977.834-4.024.505-.724-.23-1.077-.665-1.058-1.305.02-.638.412-1.455 1.182-2.45.698-.902 1.635-1.6 2.812-2.095 1.178-.495 2.196-.547 3.058-.158.742.336 1.042.84 1.05 1.513.007.674-.323 1.543-.99 2.607-.276.44-.505.776-.687 1.01-.182.232-.303.35-.362.35-.05 0-.13-.075-.24-.225a13.3 13.3 0 0 1-.362-.51c-.69-.997-.998-1.787-.923-2.373.085-.662.533-1.39 1.345-2.182.812-.792 1.554-1.248 2.227-1.368.673-.12 1.15.022 1.432.427.282.404.283 1.127.003 2.169-.472 1.76-1.295 3.284-2.47 4.57-1.176 1.286-2.434 2.05-3.774 2.29-1.218.216-2.268-.035-3.15-.75-.817-.663-1.282-1.62-1.395-2.87-.123-1.353.187-2.91.93-4.67C6.012 5.097 7.03 3.655 8.1 2.348c.875-1.065 1.748-1.758 2.617-2.08.762-.28 1.385-.246 1.87.1.484.348.647.92.488 1.716-.135.68-.614 1.625-1.436 2.836l.245.32c.594.345 1.196.517 1.804.517 1.637 0 3.39-1.042 5.257-3.125 1.185-1.325 2.072-2.196 2.662-2.612.42-.298.775-.383 1.063-.255.45.2.597.74.442 1.622-.128.728-.62 1.89-1.478 3.486z"/>
      </svg>
    );
  }
  if (b.includes("adidas")) {
    return (
      <svg className="w-4 h-4 text-black" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2 18h3.33L10.66 8.5H7.33L2 18zm6 0h3.33L16.66 6.5h-3.33L8 18zm6 0h3.33L22.66 4.5h-3.33L14 18z"/>
      </svg>
    );
  }
  if (b.includes("puma")) {
    return (
      <span className="text-[7px] font-poppins font-black tracking-tighter text-black">PUMA</span>
    );
  }
  return (
    <span className="text-[10px] font-heading font-black italic text-primary">SF</span>
  );
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % product.gallery.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [product.gallery.length]);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      className="group relative flex flex-col h-full rounded-3xl overflow-hidden border border-card-border/40 shadow-lg hover:shadow-2xl hover:shadow-black/50 hover:-translate-y-1 transition-all duration-300 font-poppins"
      style={{ background: `linear-gradient(125deg, ${LIGHT_TONE} 0%, ${LIGHT_TONE} 44%, ${ACCENT} 44%, ${ACCENT} 100%)` }}
    >
      {/* Tag Badge */}
      <span className="absolute top-3.5 left-3.5 z-20 bg-black/75 text-white backdrop-blur-md text-[9px] font-bold tracking-widest px-3 py-1 rounded-full">
        {product.tag === "Popular" ? "Best Seller" : product.tag || "Destacado"}
      </span>

      {/* Discount Badge */}
      {discount > 0 && (
        <span className="absolute top-11 left-3.5 z-20 bg-primary text-white text-[9px] font-black px-2.5 py-0.5 rounded-full tracking-wider shadow-md">
          -{discount}%
        </span>
      )}

      {/* Brand Logo */}
      <div className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md">
        {renderBrandLogo(product.brand)}
      </div>

      <Link href={`/productos/${product.slug}`} className="flex flex-col flex-grow cursor-pointer">
        {/* Image — floats over the light part of the diagonal */}
        <div className="relative w-full aspect-square px-5 pt-8">
          <div className="relative w-full h-full">
            {product.gallery.map((src, i) => (
              <div
                key={i}
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-out ${
                  i === currentImageIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={src}
                  alt={product.name}
                  fill
                  className="object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info — sits on the colored part, white text */}
        <div className="px-4 sm:px-5 pt-2 pb-3 flex flex-col items-center text-center text-white flex-grow">
          <div className="flex items-center gap-2">
            <span className="text-[9px] sm:text-[10px] font-bold tracking-widest text-white/70 uppercase">
              {product.brand}
            </span>
            <span className="flex items-center gap-0.5">
              <Star className="w-3 h-3 fill-yellow-300 text-yellow-300" />
              <span className="text-[10px] font-bold text-white/90">{product.rating.toFixed(1)}</span>
            </span>
          </div>

          <h3 className="text-[14px] sm:text-base font-black tracking-tight leading-tight mt-1 line-clamp-2 drop-shadow-sm">
            {product.name}
          </h3>

          <span className="text-[10px] sm:text-[11px] font-medium text-white/80 mt-1">
            {getTagline(product.category)}
          </span>

          {product.stock <= 4 && (
            <span className="text-[10px] font-bold text-white mt-1 bg-black/25 px-2 py-0.5 rounded-full">
              ¡Últimas {product.stock} unidades!
            </span>
          )}

          {/* Price */}
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-xl sm:text-2xl font-black tracking-tight drop-shadow-sm">
              S/. {(product.price * 3.8).toFixed(0)}
            </span>
            {discount > 0 && (
              <span className="text-xs font-bold text-white/60 line-through">
                S/. {(product.originalPrice! * 3.8).toFixed(0)}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Add to cart — solid pill button over the colored part */}
      <div className="px-4 sm:px-5 pb-5 pt-1 mt-auto flex justify-center">
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product);
          }}
          aria-label={`Añadir ${product.name} al carrito`}
          className="group/btn relative inline-flex items-center justify-center gap-2 w-full bg-white text-[#d11f2a] hover:text-white px-4 py-3 rounded-full font-black text-[11px] sm:text-xs tracking-widest uppercase shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)] hover:shadow-[0_10px_24px_-4px_rgba(0,0,0,0.6)] active:scale-[0.97] transition-all duration-300 cursor-pointer overflow-hidden"
        >
          {/* Fill that wipes in on hover */}
          <span className="absolute inset-0 bg-black translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />
          <span className="relative flex items-center justify-center w-5 h-5 rounded-full bg-[#d11f2a] text-white group-hover/btn:bg-white group-hover/btn:text-black transition-colors duration-300">
            <ShoppingBag className="w-3 h-3" strokeWidth={2.5} />
          </span>
          <span className="relative">Añadir al carrito</span>
        </button>
      </div>
    </div>
  );
}
