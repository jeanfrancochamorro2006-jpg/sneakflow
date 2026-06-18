"use client";

import { useState } from "react";
import { MessageCircle, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate successful form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 5000);
  };

  const contactInfo = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+51 999 999 999",
      href: "https://wa.me/51999999999",
      label: "Chatea con nosotros"
    },
    {
      icon: Mail,
      title: "Correo Electrónico",
      value: "soporte@sneakflow.com",
      href: "mailto:soporte@sneakflow.com",
      label: "Escríbenos en cualquier momento"
    },
    {
      icon: MapPin,
      title: "Nuestra Oficina",
      value: "Av. Larco 123, Miraflores, Lima, Perú",
      href: "https://maps.google.com",
      label: "Visítanos previa cita"
    },
    {
      icon: Clock,
      title: "Horario de Atención",
      value: "Lun - Sáb: 9:00 AM - 8:00 PM",
      label: "Domingos cerrado"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-grow pt-28 pb-20">
        
        {/* Banner Section */}
        <section className="bg-light py-16 mb-16 border-y border-card-border/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-tech mb-2 inline-block">¿Necesitas Ayuda?</span>
            <h1 className="text-3xl sm:text-4xl font-heading font-black italic uppercase tracking-wider text-white">Contacto</h1>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-3 rounded-full" />
            <p className="text-sm text-gray-400 font-medium max-w-xl mx-auto mt-4 leading-relaxed">
              ¿Tienes dudas sobre algún modelo, disponibilidad de tallas o quieres coordinar un envío especial? Escríbenos y te responderemos a la brevedad.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Panel: Contact info */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-xl font-heading font-black italic uppercase tracking-wider text-white">Información de Contacto</h2>
              <p className="text-sm text-gray-400 font-medium leading-relaxed">
                Utiliza cualquiera de nuestros canales oficiales para recibir soporte. Priorizamos la atención inmediata vía WhatsApp.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-4">
                {contactInfo.map((info, idx) => {
                  const Icon = info.icon;
                  const isLink = !!info.href;

                  return (
                    <div
                      key={idx}
                      className="bg-light p-5 rounded-2xl border border-card-border/40 flex gap-4 items-start"
                    >
                      <div className="w-10 h-10 rounded-xl bg-background border border-card-border/40 text-primary flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-xs font-bold font-tech uppercase tracking-wider text-white">{info.title}</h3>
                        {isLink ? (
                          <a
                            href={info.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-gray-300 hover:text-primary transition-colors block"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <span className="text-sm font-semibold text-gray-300 block">{info.value}</span>
                        )}
                        <span className="text-[10px] text-gray-500 font-bold block font-tech uppercase tracking-wider">{info.label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Panel: Form */}
            <div className="lg:col-span-7 bg-light p-6 sm:p-10 rounded-3xl border border-card-border/40">
              
              {isSubmitted ? (
                /* Success feedback */
                <div className="text-center py-10 flex flex-col items-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 flex items-center justify-center shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-heading font-black italic uppercase tracking-wider text-white">¡Mensaje Enviado con Éxito!</h3>
                  <p className="text-sm text-gray-400 font-medium max-w-sm">
                    Hemos recibido tus datos correctamente. Un asesor comercial se pondrá en contacto contigo en las próximas horas.
                  </p>
                </div>
              ) : (
                /* Form fields */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-xl font-heading font-black italic uppercase tracking-wider text-white mb-2">Envíanos un Mensaje</h2>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-bold text-gray-400 font-tech uppercase tracking-wider">Nombre Completo *</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-background border border-card-border/60 text-sm text-white px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                        placeholder="Escribe tu nombre"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-gray-400 font-tech uppercase tracking-wider">Correo Electrónico *</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-background border border-card-border/60 text-sm text-white px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                        placeholder="ejemplo@correo.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-bold text-gray-400 font-tech uppercase tracking-wider">Teléfono o Celular (Opcional)</label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-background border border-card-border/60 text-sm text-white px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                      placeholder="+51 999 999 999"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-gray-400 font-tech uppercase tracking-wider">Mensaje o Consulta *</label>
                    <textarea
                      name="message"
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full bg-background border border-card-border/60 text-sm text-white px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                      placeholder="Cuéntanos en qué podemos ayudarte..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-xl text-sm transition-all shadow-md shadow-primary/20 cursor-pointer font-tech uppercase tracking-widest"
                  >
                    <Send className="w-4 h-4" />
                    Enviar Mensaje
                  </button>
                </form>
              )}

            </div>

          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
