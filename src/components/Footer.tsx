"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, Mail, MapPin, ChevronDown, ArrowUpRight } from "lucide-react";
import { FacebookIcon, InstagramIcon, TwitterIcon, WhatsAppIcon } from "@/components/icons/SocialIcons";

const linkSections = [
  {
    id: "catalogo",
    title: "Catálogo",
    links: [
      { label: "Todos los Modelos", href: "/productos" },
      { label: "Nuevos Ingresos", href: "/productos?tag=Nuevo" },
      { label: "Sport", href: "/productos?category=Sport" },
      { label: "Urban", href: "/productos?category=Urban" },
      { label: "Retro", href: "/productos?category=Retro" },
    ],
  },
  {
    id: "compradores",
    title: "Compradores",
    links: [
      { label: "Envíos y Entregas", href: "/servicios" },
      { label: "Garantía de Compra", href: "/servicios" },
      { label: "Sobre Nosotros", href: "/nosotros" },
      { label: "Guía de Tallas", href: "/blog" },
      { label: "Preguntas Frecuentes", href: "/contacto" },
    ],
  },
];

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com", Icon: InstagramIcon, hover: "hover:bg-[#E1306C]" },
  { name: "Facebook", href: "https://facebook.com", Icon: FacebookIcon, hover: "hover:bg-[#1877F2]" },
  { name: "WhatsApp", href: "https://wa.me/51999999999", Icon: WhatsAppIcon, hover: "hover:bg-[#25D366]" },
  { name: "Twitter", href: "https://twitter.com", Icon: TwitterIcon, hover: "hover:bg-white hover:text-black" },
];

export default function Footer() {
  // Single-open accordion (mobile only). null = all collapsed.
  const [openId, setOpenId] = useState<string | null>(null);
  const year = new Date().getFullYear();

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <footer className="relative bg-[#050505] pt-16 sm:pt-20 pb-10">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-8 md:gap-y-12">
          {/* Brand Col */}
          <div className="flex flex-col space-y-5 md:col-span-2 mb-4 md:mb-0">
            <Link href="/" className="inline-block group">
              <span className="text-4xl font-heading text-white tracking-normal group-hover:text-primary transition-colors duration-300">
                Sneak<span className="text-primary group-hover:text-white transition-colors duration-300">Flow</span>
              </span>
            </Link>
            <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-sm">
              Más que una tienda de zapatillas, somos el punto de partida de tu próximo gran paso. Comodidad premium,
              estilo auténtico y el mejor servicio a tu disposición.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map(({ name, href, Icon, hover }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={`w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white ${hover} transition-colors border border-white/10`}
                >
                  <Icon className="w-4.5 h-4.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link sections (accordion on mobile, static columns on desktop) */}
          {linkSections.map((section) => {
            const isOpen = openId === section.id;
            return (
              <div key={section.id} className="border-b border-white/10 md:border-none">
                <button
                  type="button"
                  onClick={() => toggle(section.id)}
                  aria-expanded={isOpen}
                  className="flex items-center justify-between w-full py-4 md:py-0 md:pointer-events-none md:cursor-default text-left"
                >
                  <h3 className="text-xs font-heading font-bold tracking-widest text-white uppercase">
                    {section.title}
                  </h3>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 transition-transform duration-300 md:hidden ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out md:grid-rows-[1fr] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <ul className="overflow-hidden space-y-2.5 pb-5 md:pb-0 md:pt-4">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-xs font-medium text-gray-400 hover:text-white hover:pl-1 transition-all inline-block"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          {/* Contacts (accordion on mobile, static column on desktop) */}
          <div className="border-b border-white/10 md:border-none">
            <button
              type="button"
              onClick={() => toggle("contactos")}
              aria-expanded={openId === "contactos"}
              className="flex items-center justify-between w-full py-4 md:py-0 md:pointer-events-none md:cursor-default text-left"
            >
              <h3 className="text-xs font-heading font-bold tracking-widest text-white uppercase">Contactos</h3>
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform duration-300 md:hidden ${
                  openId === "contactos" ? "rotate-180 text-primary" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out md:grid-rows-[1fr] ${
                openId === "contactos" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <ul className="overflow-hidden space-y-3 pb-5 md:pb-0 md:pt-4">
                <li className="flex items-start gap-2.5 text-xs text-gray-400">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">Av. Larco 123, Miraflores, Lima</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-gray-400">
                  <MessageCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <a
                    href="https://wa.me/51999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    +51 999 999 999
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-gray-400">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <a href="mailto:hello@sneakflow.com" className="hover:text-white transition-colors">
                    hello@sneakflow.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom / Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 pt-8 border-t border-white/10 text-[10px] font-bold tracking-wider text-gray-600">
          <p className="text-center sm:text-left">© {year} SNEAKFLOW. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <Link href="/nosotros" className="hover:text-gray-300 transition-colors">
              Políticas de Privacidad
            </Link>
            <Link href="/contacto" className="hover:text-gray-300 transition-colors">
              Condiciones del Servicio
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="hidden sm:inline-flex items-center gap-1 text-gray-500 hover:text-primary transition-colors"
              aria-label="Volver arriba"
            >
              Subir
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
