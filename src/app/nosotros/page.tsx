import Image from "next/image";
import { History, Target, Compass, Award, ShieldCheck, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Nosotros | SneakFlow",
  description: "Conoce la historia, misión, visión y los valores de SneakFlow, tu tienda líder de zapatillas urbanas y deportivas premium.",
};

export default function NosotrosPage() {
  const stats = [
    { value: "+10,000", label: "Clientes Satisfechos" },
    { value: "+5,000", label: "Pedidos Entregados" },
    { value: "98%", label: "Tasa de Aprobación" },
    { value: "+5 Años", label: "En el Mercado" },
  ];

  const valuesList = [
    {
      icon: Award,
      title: "Autenticidad Garantizada",
      description: "Solo importamos productos originales verificados. No trabajamos con réplicas ni imitaciones de ningún tipo."
    },
    {
      icon: ShieldCheck,
      title: "Transparencia Total",
      description: "Coordinaciones de pago y entregas claras desde el primer contacto. Sin cargos ocultos ni sorpresas de último minuto."
    },
    {
      icon: Zap,
      title: "Eficiencia y Rapidez",
      description: "Entendemos la emoción de recibir tus sneakers nuevos, por lo que aceleramos el despacho para entregarlo lo antes posible."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-grow pt-28 pb-20">
        
        {/* Banner Section */}
        <section className="bg-light py-16 mb-16 border-y border-card-border/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-tech mb-2 inline-block">Nuestra Identidad</span>
            <h1 className="text-3xl sm:text-4xl font-heading font-black italic uppercase tracking-wider text-white">Sobre Nosotros</h1>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-3 rounded-full" />
            <p className="text-sm text-gray-400 font-medium max-w-xl mx-auto mt-4 leading-relaxed">
              Pasión por el calzado urbano, compromiso con la autenticidad y el mejor servicio al cliente.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* History Section */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-light border border-card-border/40 shadow-xl shadow-black/20">
              <Image
                src="/images/blog/blog-1.png"
                alt="Historia de SneakFlow"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-5">
              <span className="text-xs text-primary font-bold uppercase tracking-widest flex items-center gap-1.5 font-tech">
                <History className="w-4 h-4" /> Desde el Origen
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-black italic uppercase tracking-wider text-white">
                Nuestra Historia
              </h2>
              <p className="text-sm text-gray-400 font-medium leading-relaxed">
                SneakFlow nació de un pequeño grupo de entusiastas y coleccionistas de calzado urbano en Lima, cansados de las dificultades para conseguir lanzamientos mundiales auténticos y a precios justos.
              </p>
              <p className="text-sm text-gray-400 font-medium leading-relaxed">
                En 2021, decidimos dar el salto y consolidar una estructura de importaciones que conectara de forma directa a nuestros clientes con las tendencias mundiales de marcas como Nike, Adidas y Puma. Hoy nos enorgullece ser un referente de confianza y calidad para miles de clientes en todo el país.
              </p>
            </div>
          </section>

          {/* Mission & Vision Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-light p-8 rounded-3xl border border-card-border/40 space-y-4 shadow-xl shadow-black/10">
              <div className="w-10 h-10 bg-background border border-card-border/40 text-primary rounded-xl flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-heading font-black italic uppercase tracking-wider text-white">Misión</h3>
              <p className="text-sm text-gray-400 font-medium leading-relaxed">
                Proveer calzado premium y exclusivo que brinde comodidad, durabilidad y estilo personalizado a nuestros clientes, facilitando una experiencia de compra inmediata, confiable y segura a través de canales digitales modernos.
              </p>
            </div>

            <div className="bg-light p-8 rounded-3xl border border-card-border/40 space-y-4 shadow-xl shadow-black/10">
              <div className="w-10 h-10 bg-background border border-card-border/40 text-primary rounded-xl flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-heading font-black italic uppercase tracking-wider text-white">Visión</h3>
              <p className="text-sm text-gray-400 font-medium leading-relaxed">
                Ser reconocidos en el 2028 como la principal e-commerce de sneakers originales e importados de Latinoamérica, destacando por nuestra seriedad de servicio, catálogo a la vanguardia de la moda y un soporte postventa insuperable.
              </p>
            </div>
          </section>

          {/* Stats section */}
          <section className="bg-light border border-card-border/40 text-white rounded-3xl p-8 sm:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center shadow-xl shadow-black/15">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-1">
                <span className="block text-3xl sm:text-4xl font-heading font-black italic uppercase tracking-wider text-primary">{stat.value}</span>
                <span className="block text-xs text-gray-400 font-bold uppercase tracking-wider font-tech">{stat.label}</span>
              </div>
            ))}
          </section>

          {/* Values Section */}
          <section className="space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <h2 className="text-2xl font-heading font-black italic uppercase tracking-wider text-white">Nuestros Valores Fundamentales</h2>
              <div className="w-10 h-0.5 bg-primary mx-auto mt-2 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {valuesList.map((value, i) => {
                const Icon = value.icon;
                return (
                  <div key={i} className="bg-light p-6 rounded-2xl border border-card-border/40 space-y-4 flex flex-col items-center text-center shadow-lg shadow-black/5">
                    <div className="w-11 h-11 rounded-full bg-background border border-card-border/40 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-heading font-black italic uppercase tracking-wider text-white">{value.title}</h3>
                    <p className="text-xs text-gray-400 font-medium leading-relaxed">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </section>

        </div>

      </main>

      <Footer />
    </div>
  );
}
