import { Truck, ShieldCheck, Headphones, RefreshCw, MessageSquareHeart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Servicios | SneakFlow",
  description: "Descubre los servicios y garantías que ofrece SneakFlow: envíos nacionales seguros, política de cambios de talla fácil, atención directa por WhatsApp y soporte postventa.",
};

export default function ServiciosPage() {
  const detailedServices = [
    {
      icon: Truck,
      title: "Despachos & Envíos Nacionales",
      description: "Entregamos a nivel nacional mediante operadores logísticos certificados como Olva Courier y Shalom. Los pedidos en Lima Metropolitana se entregan dentro de las primeras 24 a 48 horas con opción a pago contraentrega. Para provincias, el tiempo estimado oscila entre 2 y 4 días útiles con número de seguimiento en tiempo real.",
      details: ["Opción contraentrega en Lima", "Seguimiento en línea 24/7", "Embalaje especial reforzado sin costo"]
    },
    {
      icon: ShieldCheck,
      title: "Garantía de Autenticidad",
      description: "Nuestra reputación se cimenta sobre la confianza y la autenticidad. Todo calzado de nuestro catálogo es importado legalmente y verificado minuciosamente por nuestro personal especializado antes de salir de almacén. Aseguramos que recibas un producto 100% original, en su caja correspondiente y con etiquetas oficiales.",
      details: ["Verificación por lote de importación", "Inspección física de costuras y suela", "Caja original oficial incluida"]
    },
    {
      icon: Headphones,
      title: "Asesoramiento de Talla Personalizado",
      description: "Entendemos que comprar zapatillas online puede generar dudas sobre el tallaje correcto. Por ello, nuestros asesores están capacitados para ayudarte a medir el largo de tu plantilla interna y guiarte en la equivalencia de tallas US, UK, EUR y centímetros (cm) de cada marca para asegurar un calce perfecto.",
      details: ["Atención inmediata por WhatsApp", "Tabla de conversión oficial interactiva", "Recomendaciones según horma del calzado"]
    },
    {
      icon: RefreshCw,
      title: "Política de Cambios y Devoluciones",
      description: "Si el calzado que ordenaste no te queda como esperabas, ¡no te preocupes! Ofrecemos una política de cambios de talla ágil y sin complicaciones durante las primeras 48 horas posteriores a la entrega. El calzado debe encontrarse sin uso, con sus etiquetas puestas y la caja intacta.",
      details: ["Plazo de 48 horas para reportar", "Coordinación directa vía WhatsApp", "Cambio sin recargo si vienes a oficina"]
    },
    {
      icon: MessageSquareHeart,
      title: "Soporte y Cuidado Postventa",
      description: "Tu relación con SneakFlow no termina al recibir tu pedido. Ofrecemos recomendaciones personalizadas sobre los mejores productos de cuidado, limpieza e impermeabilización según el material de tus sneakers (cuero, gamuza, mesh o lona). Resolvemos tus consultas técnicas en cualquier momento.",
      details: ["Tips de limpieza especializados", "Recomendaciones de uso diario", "Consultas directas abiertas"]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-grow pt-28 pb-20">
        
        {/* Header Section */}
        <section className="bg-light py-16 mb-16 border-y border-card-border/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-tech mb-2 inline-block">Garantía y Confianza</span>
            <h1 className="text-3xl sm:text-4xl font-heading font-black italic uppercase tracking-wider text-white">Nuestros Servicios</h1>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-3 rounded-full" />
            <p className="text-sm text-gray-400 font-medium max-w-xl mx-auto mt-4 leading-relaxed">
              Descubre los beneficios y respaldos comerciales oficiales que hacen de SneakFlow una experiencia de compra premium y segura.
            </p>
          </div>
        </section>

        {/* Detailed Services list */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {detailedServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-light p-6 sm:p-10 rounded-3xl border border-card-border/40 shadow-xl shadow-black/15 transition-all flex flex-col md:flex-row gap-6 sm:gap-8 items-start"
              >
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-2xl bg-background border border-card-border/40 text-primary flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Text Panel */}
                <div className="space-y-4 flex-grow">
                  <h2 className="text-xl font-heading font-black italic uppercase tracking-wider text-white">
                    {service.title}
                  </h2>
                  <p className="text-sm text-gray-400 font-medium leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Bullets List */}
                  <div className="pt-2">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-bold text-gray-300 font-tech uppercase tracking-wider">
                      {service.details.map((bullet, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </main>

      <Footer />
    </div>
  );
}
