"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star, ShoppingBag } from "lucide-react";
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
    <div className="group flex flex-col bg-light rounded-2xl sm:rounded-[32px] overflow-hidden border border-card-border/60 hover:shadow-2xl hover:shadow-white/5 transition-all duration-300 relative h-full p-2 sm:p-3 font-poppins">

      {/* Clickable Image & Info Area */}
      <Link href={`/productos/${product.slug}`} className="block flex-grow group/link cursor-pointer">

        {/* Image Frame */}
        <div className="relative w-full aspect-square bg-[#0c0d11]/80 rounded-xl sm:rounded-[24px] flex items-center justify-center overflow-hidden border border-card-border/30">

          {/* Best Seller / Tag Badge */}
          <span className="absolute top-2 left-2 sm:top-3.5 sm:left-3.5 z-10 bg-black/60 text-white backdrop-blur-md text-[8px] sm:text-[9px] font-bold tracking-wider sm:tracking-widest px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-white/5 font-poppins">
            {product.tag === "Popular" ? "Best Seller" : product.tag || "Destacado"}
          </span>

          {/* Discount Badge */}
          {discount > 0 && (
            <span className="absolute bottom-2 left-2 sm:bottom-3.5 sm:left-3.5 z-10 bg-primary text-white text-[8px] font-bold px-2 py-0.5 rounded-full tracking-wider font-poppins">
              -{discount}%
            </span>
          )}

          {/* Brand Logo Circular Badge */}
          <div className="absolute top-2 right-2 sm:top-3.5 sm:right-3.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white flex items-center justify-center shadow-md">
            {renderBrandLogo(product.brand)}
          </div>

          {/* Product Image Carousel (CSS crossfade — no mount/unmount) */}
          <div className="relative w-full h-full">
            {product.gallery.map((src, i) => (
              <div
                key={i}
                className={`absolute inset-0 flex items-center justify-center p-3 sm:p-6 transition-opacity duration-500 ease-out ${
                  i === currentImageIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={src}
                  alt={product.name}
                  fill
                  className="object-contain drop-shadow-[0_12px_24px_rgba(255,75,75,0.08)]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))}

            {/* Cloud Hover Overlay */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
               <span className="bg-white/90 backdrop-blur-md text-black px-5 py-2.5 rounded-full font-bold text-[11px] tracking-widest font-poppins shadow-[0_0_20px_rgba(255,255,255,0.3)] transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2">
                 Ver más detalles
                 <ArrowUpRight className="w-3.5 h-3.5" />
               </span>
            </div>
          </div>

          {/* Carousel Dot Indicators */}
          <div className="absolute bottom-3.5 left-1/2 transform -translate-x-1/2 flex gap-1 z-30">
            {product.gallery.map((_, i) => (
              <span 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentImageIndex ? 'w-3 bg-white' : 'w-1.5 bg-white/40'}`} 
              />
            ))}
          </div>
        </div>

        {/* Content Box */}
        <div className="px-1.5 sm:px-3 pt-3 sm:pt-4 pb-1 flex flex-col flex-grow">
          {/* Brand & Rating Row */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9px] sm:text-[10px] text-gray-500 font-bold tracking-wider font-poppins truncate">
              {product.brand}
            </span>
            <div className="flex gap-0.5 items-center flex-shrink-0">
              <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
              <span className="text-[10px] font-bold text-gray-400 ml-0.5 font-poppins">
                {product.rating.toFixed(1)}
              </span>
            </div>
          </div>

          {/* Product Full Name */}
          <h3 className="text-[13px] sm:text-[15px] font-bold text-white group-hover:text-primary transition-colors tracking-tight leading-snug mt-1 font-poppins line-clamp-2 min-h-[2.25rem] sm:min-h-[2.5rem]">
            {product.name}
          </h3>

          {/* Tagline / Subtitle */}
          <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium mt-0.5 font-poppins">
            {getTagline(product.category)}
            {product.stock <= 4 && (
              <span className="text-red-500 font-bold ml-1.5">• ¡Últimas {product.stock}!</span>
            )}
          </span>

          {/* Description (hidden on small screens to keep 2-col cards clean) */}
          <p className="hidden sm:block text-gray-400 text-xs mt-2 font-light leading-relaxed flex-grow line-clamp-2 font-poppins">
            {product.description}
          </p>
        </div>

      </Link>

      {/* Footer (Price and Buy Button) — stacks on mobile, inline on larger screens */}
      <div className="px-1.5 sm:px-3 pt-2 pb-1 sm:pb-1 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mt-auto">
        {/* Price Badge */}
        <div className="bg-background border border-card-border/40 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-bold text-xs sm:text-sm font-poppins text-center sm:text-left self-start">
          S/. {(product.price * 3.8).toFixed(0)}
        </div>

        {/* Buy Now Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product);
          }}
          aria-label={`Añadir ${product.name} al carrito`}
          className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto bg-white hover:bg-primary text-black hover:text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-full font-bold text-[11px] tracking-wider transition-all cursor-pointer shadow-md font-poppins z-30 relative"
        >
          <span>Añadir</span>
          <ShoppingBag className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
