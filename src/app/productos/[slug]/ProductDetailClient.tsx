"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ShoppingBag, Plus, Minus, Star, ShieldCheck, Check, Truck, RefreshCw } from "lucide-react";
import { Product, products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);

  // Sync active image if product changes (due to related product navigation)
  useEffect(() => {
    setActiveImage(product.image);
    setQuantity(1);
    setAddedMessage(false);
  }, [product]);

  // Find 4 related products of the same category, excluding current product
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const incrementQty = () => {
    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrementQty = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
    }, 3000);
  };

  // Compile WhatsApp link for single product inquiry
  const getWhatsAppLink = () => {
    const text = `Hola SneakFlow, estoy interesado en adquirir ${quantity} par(es) de zapatillas "${product.name}" de la marca "${product.brand}" por el precio total de S/. ${(product.price * quantity * 3.8).toFixed(2)}. ¿Tienen stock disponible en talla estándar?`;
    return `https://wa.me/51999999999?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-background text-foreground">
      
      {/* Product Main Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-20">
        
        {/* Left Column: Image Gallery */}
        <div className="space-y-4">
          {/* Main Image Container */}
          <div className="relative w-full aspect-square bg-light rounded-3xl overflow-hidden border border-card-border flex items-center justify-center p-8">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              className="object-contain drop-shadow-[0_15px_30px_rgba(255,75,75,0.1)] transition-all duration-300"
              sizes="(max-w-7xl) 50vw, 100vw"
              priority
            />
          </div>

          {/* Thumbnail Gallery Row */}
          <div className="flex gap-4 overflow-x-auto pb-2">
            {product.gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img)}
                className={`relative w-20 h-20 bg-light rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all p-2 flex items-center justify-center cursor-pointer ${
                  activeImage === img ? "border-primary" : "border-transparent hover:border-gray-700"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} gallery image ${i + 1}`}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Information Panel */}
        <div className="flex flex-col space-y-6">
          
          {/* Tag & Brand */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              {product.tag && (
                <span className="bg-primary text-white text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full font-tech">
                  {product.tag === "Popular" ? "HOT" : product.tag}
                </span>
              )}
              <span className="text-xs text-gray-500 font-bold uppercase tracking-widest font-tech">
                {product.brand}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight leading-tight uppercase">
              {product.name}
            </h1>
          </div>

          {/* Ratings & Stock Status */}
          <div className="flex items-center gap-6 border-b border-card-border pb-5">
            <div className="flex items-center gap-1.5">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-500 text-yellow-500"
                        : "text-gray-700"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-black text-white">{product.rating.toFixed(1)}</span>
            </div>

            <span className={`text-xs font-bold uppercase flex items-center gap-1.5 ${
              product.stock <= 4 ? "text-red-500" : "text-green-500"
            }`}>
              <Check className="w-4 h-4" />
              {product.stock <= 4 ? `¡Solo quedan ${product.stock} unidades!` : `En stock (${product.stock} disponibles)`}
            </span>
          </div>

          {/* Price Tag */}
          <div className="flex items-baseline gap-4">
            <span className="text-3xl sm:text-4xl font-tech font-bold text-white">
              S/. {(product.price * 3.8).toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-gray-600 font-semibold line-through">
                S/. {(product.originalPrice * 3.8).toFixed(2)}
              </span>
            )}
          </div>

          {/* Descriptions */}
          <div className="space-y-4 text-sm leading-relaxed text-gray-400">
            <p className="font-bold text-gray-300">{product.description}</p>
            <p className="font-medium">{product.fullDescription}</p>
          </div>

          {/* Technical Specs List */}
          <div className="bg-light p-6 rounded-2xl border border-card-border/80 space-y-3">
            <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">Características Técnicas:</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-500 font-semibold list-disc list-inside">
              {product.features.map((feature, idx) => (
                <li key={idx} className="leading-relaxed">{feature}</li>
              ))}
            </ul>
          </div>

          {/* Quantity and Actions Container */}
          <div className="space-y-4 pt-4 border-t border-card-border">
            
            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-heading font-bold uppercase tracking-wider text-gray-400">Cantidad:</span>
              <div className="flex items-center bg-light border border-card-border rounded-xl px-2">
                <button
                  onClick={decrementQty}
                  disabled={quantity <= 1}
                  className="p-2 text-gray-500 hover:text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-black text-white">
                  {quantity}
                </span>
                <button
                  onClick={incrementQty}
                  disabled={quantity >= product.stock}
                  className="p-2 text-gray-500 hover:text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Actions Buttons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={handleAddToCart}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-white hover:bg-gray-200 text-black font-bold py-4 px-6 rounded-2xl text-xs uppercase tracking-widest transition-all shadow-md cursor-pointer"
              >
                {addedMessage ? (
                  <>
                    <Check className="w-4.5 h-4.5 text-primary" />
                    ¡Añadido!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4.5 h-4.5" />
                    Agregar al Carrito
                  </>
                )}
              </button>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-hover text-white font-bold py-4 px-6 rounded-2xl text-xs uppercase tracking-widest transition-all shadow-lg shadow-primary/20 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                Comprar por WhatsApp
              </a>
            </div>
          </div>

          {/* Secure Trust items */}
          <div className="grid grid-cols-3 gap-2.5 pt-4 text-center border-t border-card-border">
            <div className="flex flex-col items-center p-3 bg-light rounded-xl border border-card-border/60">
              <Truck className="w-5 h-5 text-primary mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-white">Envío Rápido</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-light rounded-xl border border-card-border/60">
              <ShieldCheck className="w-5 h-5 text-primary mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-white">Garantía Oficial</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-light rounded-xl border border-card-border/60">
              <RefreshCw className="w-5 h-5 text-primary mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-white">Cambio de Talla</span>
            </div>
          </div>

        </div>
      </div>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-card-border pt-16">
          <div className="mb-8">
            <h2 className="text-2xl font-heading font-black text-white uppercase tracking-tight">Productos Relacionados</h2>
            <div className="w-10 h-0.5 bg-primary mt-2 rounded-full" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
