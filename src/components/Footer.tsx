"use client";

import Link from "next/link";
import { MessageCircle, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      href: "https://instagram.com",
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...props}
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      href: "https://facebook.com",
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...props}
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    {
      href: "https://twitter.com",
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...props}
        >
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-background border-t border-card-border/80 text-gray-500 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-card-border/80">
          
          {/* Brand Col */}
          <div className="flex flex-col space-y-5 lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="text-xl font-heading font-black italic tracking-wider text-white">
                SNEAK<span className="text-primary font-heading font-black italic">FLOW</span>
              </span>
            </Link>
            <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-sm">
              Zapatillas deportivas y urbanas premium creadas para quienes no eligen entre el máximo rendimiento y el estilo de calle.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-light border border-card-border text-gray-400 hover:text-primary hover:border-primary flex items-center justify-center transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Catalog Col */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-xs font-heading font-bold uppercase tracking-widest text-white">
              Catálogo
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/productos" className="text-xs font-medium hover:text-white transition-colors">Todos los Modelos</Link>
              </li>
              <li>
                <Link href="/productos?tag=Nuevo" className="text-xs font-medium hover:text-white transition-colors">Nuevos Ingresos</Link>
              </li>
              <li>
                <Link href="/productos?category=Sport" className="text-xs font-medium hover:text-white transition-colors font-tech uppercase">Sport</Link>
              </li>
              <li>
                <Link href="/productos?category=Urban" className="text-xs font-medium hover:text-white transition-colors font-tech uppercase">Urban</Link>
              </li>
              <li>
                <Link href="/productos?category=Retro" className="text-xs font-medium hover:text-white transition-colors font-tech uppercase">Retro</Link>
              </li>
            </ul>
          </div>

          {/* Buyers Col */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-xs font-heading font-bold uppercase tracking-widest text-white">
              Compradores
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/servicios" className="hover:text-white transition-colors">Envíos y Entregas</Link>
              </li>
              <li>
                <Link href="/servicios" className="hover:text-white transition-colors">Garantía de Compra</Link>
              </li>
              <li>
                <Link href="/nosotros" className="hover:text-white transition-colors">Sobre Nosotros</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">Guía de Tallas</Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-white transition-colors">Preguntas Frecuentes</Link>
              </li>
            </ul>
          </div>

          {/* Contacts Col */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-xs font-heading font-bold uppercase tracking-widest text-white">
              Contactos
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-xs text-gray-400">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">Av. Larco 123, Miraflores, Lima</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-gray-400">
                <MessageCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <a href="https://wa.me/51999999999" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  +51 999 999 999
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-gray-400">
                <Mail className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="hover:text-white transition-colors">hello@sneakflow.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom / Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[10px] font-bold tracking-wider uppercase text-gray-600">
          <p>© {new Date().getFullYear()} SNEAKFLOW. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <Link href="/nosotros" className="hover:text-gray-400 transition-colors">Políticas de Privacidad</Link>
            <Link href="/contacto" className="hover:text-gray-400 transition-colors">Condiciones del Servicio</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
