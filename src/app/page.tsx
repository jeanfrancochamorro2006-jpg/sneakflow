"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const { addToCart } = useCart();

  // Get top 4 featured products for homepage selection of champions
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-white">
      {/* Navigation */}
      <Navbar />

      {/* Main Hero Campaign Section */}
      <Hero />

      {/* Featured Products (Hits de Ventas / Selección de Campeones) */}
      <section className="py-24 bg-background border-t border-card-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end mb-12 gap-4 sm:gap-0">
            <div className="text-center sm:text-left">
              <span className="text-xs font-bold tracking-widest text-primary mb-2 block font-tech">Hits de Ventas</span>
              <h2 className="text-2xl sm:text-3xl font-heading font-black text-white tracking-tight">Selección de Campeones</h2>
            </div>
            <Link
              href="/productos"
              className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs font-bold text-white tracking-widest hover:text-primary transition-colors font-tech"
            >
              Ver Todo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid of 4 Products (Falabella Compact Style) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section (Creados para tu mejor resultado) */}
      <section className="py-24 bg-[#0c0d11] border-y border-card-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading */}
            <div className="lg:col-span-5 space-y-4 text-center lg:text-left flex flex-col items-center lg:items-start">
              <span className="text-xs font-bold tracking-widest text-primary font-tech">Tecnología y Ventajas</span>
              <h2 className="text-3xl sm:text-5xl font-heading font-black text-white leading-tight">
                Creados<br />
                Para tu<br />
                Mejor Resultado
              </h2>
              <div className="w-12 h-1 bg-primary rounded-full mt-4" />
            </div>
            
            {/* Right Column: 3 Feature Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1: Confort */}
              <div className="bg-light border border-card-border/60 rounded-3xl p-6 flex flex-col justify-between h-full relative overflow-hidden group">
                <div className="z-10">
                  <h3 className="text-base font-heading font-black text-white tracking-wider mb-2">Confort</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                    Ajuste anatómico y materiales premium seleccionados para ofrecerte un confort absoluto durante todo el día.
                  </p>
                </div>
                <div className="relative w-full h-32 mt-6 transform group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src="/images/products/product-1.png"
                    alt="Confort Premium"
                    fill
                    className="object-contain drop-shadow-[0_10px_20px_rgba(255,75,75,0.1)]"
                  />
                </div>
              </div>
              
              {/* Card 2: Tecnología */}
              <div className="bg-light border border-card-border/60 rounded-3xl p-6 flex flex-col justify-between h-full relative overflow-hidden group">
                <div className="z-10">
                  <h3 className="text-base font-heading font-black text-white tracking-wider mb-2">Tecnología</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                    Amortiguación de última generación y placa de fibra de carbono para despegues reactivos y velocidad pura.
                  </p>
                </div>
                <div className="relative w-full h-32 mt-6 transform group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src="/images/products/product-2.png"
                    alt="Tecnología Avanzada"
                    fill
                    className="object-contain drop-shadow-[0_10px_20px_rgba(255,75,75,0.1)]"
                  />
                </div>
              </div>
              
              {/* Card 3: Estilo */}
              <div className="bg-light border border-card-border/60 rounded-3xl p-6 flex flex-col justify-between h-full relative overflow-hidden group">
                <div className="z-10">
                  <h3 className="text-base font-heading font-black text-white tracking-wider mb-2">Estilo</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                    Diseño contemporáneo y detalles premium que definen tu carácter en la pista y en la calle.
                  </p>
                </div>
                <div className="relative w-full h-32 mt-6 transform group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src="/images/products/product-4.png"
                    alt="Estilo Único"
                    fill
                    className="object-contain drop-shadow-[0_10px_20px_rgba(255,75,75,0.1)]"
                  />
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Promotional Athlete Banner (Muévete bajo tus propias reglas) */}
      <section className="relative py-32 overflow-hidden bg-black flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/running_athlete.png"
            alt="Atleta corriendo de SneakFlow"
            fill
            className="object-cover opacity-60"
            priority
          />
          {/* Shadow overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="max-w-2xl space-y-6 text-center sm:text-left mx-auto sm:mx-0 flex flex-col items-center sm:items-start">
            <h2 className="text-4xl sm:text-6xl font-heading font-black text-white tracking-tight leading-tight">
              Muévete bajo<br />
              tus propias reglas
            </h2>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-medium max-w-xl">
              No importa dónde estés hoy, en la calle, en el gimnasio o en la pista: SneakFlow es tu ritmo, tu estilo, tu victoria.
            </p>
            <div className="pt-4">
              <Link
                href="/productos"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-full font-bold text-xs tracking-widest transition-all shadow-xl shadow-white/5"
              >
                Inspirarse
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Section (Para cada movimiento) */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end mb-12 gap-4 sm:gap-0">
            <div className="text-center sm:text-left">
              <span className="text-xs font-bold tracking-widest text-primary mb-2 block font-tech">Colecciones</span>
              <h2 className="text-2xl sm:text-3xl font-heading font-black text-white tracking-tight">Para cada movimiento</h2>
            </div>
            <Link
              href="/productos"
              className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs font-bold text-white tracking-widest hover:text-primary transition-colors font-tech"
            >
              Ver todas las categorías
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          {/* 4 horizontal category cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Running", label: "Ligereza. Velocidad. Distancia.", image: "/images/blog/blog-2.png", href: "/productos?category=Sport" },
              { name: "Training", label: "Fuerza. Estabilidad. Control.", image: "/images/blog/blog-3.png", href: "/productos?category=Sport" },
              { name: "Lifestyle", label: "Estilo para el día a día.", image: "/images/blog/blog-1.png", href: "/productos?category=Urban" },
              { name: "Basketball", label: "Agilidad. Soporte. Juego.", image: "/images/blog/blog-4.png", href: "/productos?category=Retro" }
            ].map((cat, i) => (
              <Link
                key={i}
                href={cat.href}
                className="group relative h-48 rounded-3xl overflow-hidden border border-card-border/60 hover:border-transparent hover:shadow-2xl transition-all flex items-end p-6 bg-light"
              >
                {/* Background image overlay */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover opacity-20 group-hover:scale-105 group-hover:opacity-35 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                </div>
                
                <div className="relative z-10 flex flex-col space-y-1">
                  <span className="text-lg font-heading font-black text-white group-hover:text-primary transition-colors">
                    {cat.name}
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold tracking-wider">
                    {cat.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscribe Section (Sé el primero en moverte) */}
      <section className="py-24 bg-[#0a0b0f] border-t border-card-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Info */}
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-2xl sm:text-4xl font-heading font-black text-white tracking-tight leading-tight">
                Sé el primero<br />
                en moverte
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-semibold max-w-md">
                Suscríbete para recibir noticias, lanzamientos exclusivos y ofertas especiales.
              </p>
            </div>
            
            {/* Right form input */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md lg:justify-self-end">
              <div className="flex items-center w-full border border-white/10 rounded-full p-1.5 bg-black/40 focus-within:border-primary/50 transition-colors">
                <input
                  type="email"
                  placeholder="Introduce tu e-mail"
                  className="bg-transparent border-none outline-none text-white text-xs px-4 py-2 w-full placeholder-gray-600 font-semibold"
                />
                <button className="bg-white hover:bg-gray-200 text-black px-6 py-2.5 rounded-full font-bold text-[10px] tracking-widest transition-colors cursor-pointer flex-shrink-0">
                  Suscribirse
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

