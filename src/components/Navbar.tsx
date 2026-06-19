"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingCart, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { FacebookIcon, InstagramIcon, TwitterIcon, WhatsAppIcon } from "@/components/icons/SocialIcons";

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

  // Hover colors are kept as literal classes so Tailwind's JIT can detect them.
  const socialLinks = [
    { name: "WhatsApp", href: "https://wa.me/51999999999", Icon: WhatsAppIcon, hover: "hover:text-[#25D366]" },
    { name: "Instagram", href: "https://instagram.com", Icon: InstagramIcon, hover: "hover:text-[#E1306C]" },
    { name: "Facebook", href: "https://facebook.com", Icon: FacebookIcon, hover: "hover:text-[#1877F2]" },
    { name: "Twitter", href: "https://twitter.com", Icon: TwitterIcon, hover: "hover:text-white" },
  ];

  const announcementText = "SNEAKFLOW • TU RITMO • TU ESTILO • TU VICTORIA • ENVÍOS A TODO EL PAÍS • ZAPATILLAS 100% ORIGINALES • ";

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-2xl"
          : "bg-background/50 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none"
      }`}
    >
      {/* Top Announcement Bar (Marquee / Carrusel) */}
      <div className="w-full bg-primary text-white overflow-hidden py-2 flex whitespace-nowrap">
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: "-50%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
          className="flex whitespace-nowrap text-[10px] sm:text-xs font-black tracking-[0.2em] font-tech"
        >
          <span>{announcementText}{announcementText}{announcementText}{announcementText}</span>
          <span>{announcementText}{announcementText}{announcementText}{announcementText}</span>
        </motion.div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-card-border/40">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-3xl font-heading text-white tracking-normal group-hover:scale-105 transition-transform duration-300 drop-shadow-md">
                Sneak<span className="text-primary">Flow</span>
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
                  className={`text-xs font-tech font-bold tracking-widest transition-colors relative py-2 group ${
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

            {/* Cart Icon + Text + Counter Bubble */}
            <Link
              href="/carrito"
              className="relative flex items-center gap-2 p-2 text-gray-400 hover:text-white transition-colors font-tech text-xs font-bold tracking-widest"
              aria-label="Ver carrito"
            >
              <span className="relative">
                <ShoppingCart className="w-4.5 h-4.5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-[9px] font-black min-w-4.5 h-4.5 px-1 rounded-full flex items-center justify-center border border-background leading-none">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </span>
              <span>CARRITO</span>
            </Link>

            <a
              href="https://wa.me/51999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-black px-6 py-2.5 rounded-full font-bold text-xs tracking-widest transition-all shadow-lg hover:shadow-white/5"
            >
              <WhatsAppIcon className="w-4 h-4" />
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
                <span className="absolute top-0 right-0 bg-primary text-white text-[9px] font-black min-w-4.5 h-4.5 px-1 rounded-full flex items-center justify-center border border-background leading-none">
                  {cartCount > 99 ? "99+" : cartCount}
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

      {/* Social Media Bar: Horizontal, Desktop only (inside header flow) */}
      <div
        className={`hidden md:flex w-full justify-center gap-10 py-2.5 border-b border-card-border/40 transition-colors ${
          isScrolled ? "bg-background/95" : "bg-transparent"
        }`}
      >
        {socialLinks.map(({ name, href, Icon, hover }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center gap-2 text-gray-400 ${hover} transition-colors`}
            title={name}
          >
            <Icon className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-tech font-bold tracking-widest uppercase">{name}</span>
          </a>
        ))}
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
                    className={`block px-3 py-2.5 rounded-xl text-sm font-tech font-bold tracking-wider transition-colors ${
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
                  className="w-full flex items-center justify-center gap-2 bg-light hover:bg-gray-800 text-white py-3 rounded-full font-tech font-bold text-xs tracking-wider transition-colors border border-card-border"
                >
                  <ShoppingCart className="w-4.5 h-4.5" />
                  Carrito ({cartCount})
                </Link>
                
                <a
                  href="https://wa.me/51999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white py-3 rounded-full font-tech font-bold text-xs tracking-wider shadow-md transition-colors"
                >
                  <WhatsAppIcon className="w-4.5 h-4.5" />
                  WhatsApp
                </a>

                {/* Social Networks on Mobile Menu */}
                <div className="flex items-center justify-center gap-6 pt-4 pb-2 border-t border-card-border/60 mt-2">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#E1306C] transition-colors">
                    <InstagramIcon className="w-5 h-5" />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#1877F2] transition-colors">
                    <FacebookIcon className="w-5 h-5" />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                    <TwitterIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

    {/*
      Social Media Bar: Fixed vertical sidebar, mobile/tablet only.
      Rendered OUTSIDE <header> on purpose: the header uses backdrop-blur
      (a backdrop-filter), which creates a containing block for fixed
      descendants. If this stayed inside, `top-1/2` would center it within
      the short header instead of the viewport, pinning it to the top.
    */}
    <div className="flex md:hidden fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col gap-5 p-3 bg-background/90 backdrop-blur-md border border-r-0 border-white/10 rounded-l-2xl shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      {socialLinks.map(({ name, href, Icon, hover }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group text-gray-400 ${hover} transition-colors`}
          title={name}
        >
          <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </a>
      ))}
    </div>
    </>
  );
}

