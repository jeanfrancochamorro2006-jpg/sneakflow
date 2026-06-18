import Image from "next/image";
import Link from "next/link";
import { User, Calendar, ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Blog & Novedades | SneakFlow",
  description: "Explora la revista oficial de SneakFlow. Encuentra consejos de limpieza, guías de tallaje, tendencias de calzado urbano y lanzamientos de zapatillas.",
};

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-grow pt-28 pb-20">
        
        {/* Page Banner */}
        <section className="bg-light py-16 mb-16 border-y border-card-border/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-tech mb-2 inline-block">Nuestra Revista</span>
            <h1 className="text-3xl sm:text-4xl font-heading font-black italic uppercase tracking-wider text-white">Revista SneakFlow</h1>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-3 rounded-full" />
            <p className="text-sm text-gray-400 font-medium max-w-xl mx-auto mt-4 leading-relaxed">
              Mantente al día con las últimas noticias del calzado urbano, tips de estilo de vida, guías de compra e instrucciones de limpieza especializada.
            </p>
          </div>
        </section>

        {/* Magazine Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col bg-light rounded-3xl overflow-hidden border border-card-border/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full"
              >
                {/* Cover Image */}
                <div className="relative w-full aspect-[16/10] bg-background overflow-hidden border-b border-card-border/30">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-w-7xl) 33vw, 100vw"
                  />
                  <span className="absolute top-4 left-4 z-10 bg-background/95 text-primary text-[10px] uppercase font-tech font-bold tracking-widest px-3 py-1 rounded-full border border-primary/20">
                    {post.category}
                  </span>
                </div>

                {/* Info Content */}
                <div className="p-6 sm:p-7 flex flex-col flex-grow">
                  {/* Meta items */}
                  <div className="flex items-center gap-4 text-gray-400 text-[11px] font-bold mb-3 font-tech uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-primary" />
                      {post.author}
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-500">
                      <Calendar className="w-3.5 h-3.5 text-card-border" />
                      {post.date}
                    </span>
                  </div>

                  <h2 className="text-lg font-heading font-black italic uppercase tracking-wider text-white leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-gray-400 text-xs mt-3 font-medium line-clamp-3 leading-relaxed flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Read article action */}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="pt-5 mt-5 border-t border-card-border/40 flex items-center justify-between group-hover:text-primary transition-colors font-tech"
                  >
                    <span className="text-xs font-bold uppercase tracking-widest text-white group-hover:text-primary transition-colors">
                      Leer Artículo Completo
                    </span>
                    <div className="w-8 h-8 rounded-full bg-background border border-card-border/60 group-hover:border-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center text-white transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </Link>

                </div>
              </article>
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
