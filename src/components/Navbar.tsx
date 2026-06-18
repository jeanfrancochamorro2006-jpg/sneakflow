"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, ShoppingCart, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on pathname change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Productos", href: "/productos" },
    { name: "Servicios", href: "/servicios" },
    { name: "Nosotros", href: "/nosotros" },
    { name: "Blog", href: "/blog" },
    { name: "Contacto", href: "/contacto" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-card-border/80 shadow-2xl"
          : "bg-background/50 backdrop-blur-sm border-b border-transparent md:bg-transparent md:backdrop-blur-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-heading font-black italic tracking-wider text-white">
                SNEAK<span className="text-primary">FLOW</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs font-tech font-bold uppercase tracking-widest transition-colors relative py-2 group ${
                    isActive ? "text-primary" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Cart & Search & WhatsApp Button (Desktop) */}
          <div className="hidden md:flex items-center gap-6">
            {/* Search Icon */}
            <Link
              href="/productos"
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Buscar productos"
            >
              <Search className="w-4.5 h-4.5" />
            </Link>

            {/* Cart Icon + Text */}
            <Link
              href="/carrito"
              className="flex items-center gap-2 p-2 text-gray-400 hover:text-white transition-colors font-tech text-xs font-bold uppercase tracking-widest"
              aria-label="Ver carrito"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              <span>CARRITO ({cartCount})</span>
            </Link>

            <a
              href="https://wa.me/51999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-black px-6 py-2.5 rounded-full font-bold text-xs tracking-widest uppercase transition-all shadow-lg hover:shadow-white/5"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              WhatsApp
            </a>
          </div>

          {/* Mobile Cart & Menu Controls */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Search */}
            <Link
              href="/productos"
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Buscar productos"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* Mobile Cart Icon */}
            <Link
              href="/carrito"
              className="relative p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Ver carrito"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border border-background">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="text-gray-400 hover:text-white p-2 focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-card-border shadow-2xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-3 sm:px-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`block px-3 py-2.5 rounded-xl text-sm font-tech font-bold uppercase tracking-wider transition-colors ${
                      isActive ? "bg-primary/10 text-primary" : "text-gray-300 hover:bg-light hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-4 px-3 flex flex-col gap-3">
                <Link
                  href="/carrito"
                  className="w-full flex items-center justify-center gap-2 bg-light hover:bg-gray-800 text-white py-3 rounded-full font-tech font-bold text-xs tracking-wider uppercase transition-colors border border-card-border"
                >
                  <ShoppingCart className="w-4.5 h-4.5" />
                  Carrito ({cartCount})
                </Link>
                
                <a
                  href="https://wa.me/51999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-black py-3 rounded-full font-tech font-bold text-xs tracking-wider uppercase shadow-md transition-colors"
                >
                  <MessageCircle className="w-4.5 h-4.5 fill-current" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

