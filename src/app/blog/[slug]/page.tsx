import { blogPosts } from "@/data/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { User, Calendar, ArrowLeft, ArrowUpRight } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return {
      title: "Artículo no encontrado | SneakFlow",
    };
  }

  return {
    title: `${post.title} | Blog SneakFlow`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Get related posts based on relatedIds
  const relatedPosts = blogPosts.filter((p) => post.relatedIds.includes(p.id));

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-grow pt-28 pb-20">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white mb-8 group transition-all font-tech uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Volver al Blog
          </Link>

          {/* Header Metadata */}
          <div className="space-y-4 mb-10">
            <span className="inline-block bg-light text-primary text-[10px] uppercase font-tech font-bold tracking-widest px-3.5 py-1 rounded-full border border-primary/20">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black italic uppercase tracking-wider text-white leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-gray-400 text-xs font-bold pt-2 border-y border-card-border/40 py-4 font-tech uppercase tracking-wider">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                Por {post.author}
              </span>
              <span className="flex items-center gap-2 text-gray-500">
                <Calendar className="w-4 h-4 text-card-border" />
                {post.date}
              </span>
            </div>
          </div>

          {/* Main Cover Image */}
          <div className="relative w-full aspect-[16/9] bg-light rounded-3xl overflow-hidden mb-12 border border-card-border/40 shadow-sm">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-w-4xl) 100vw, 1200px"
            />
          </div>

          {/* HTML Rich text body content */}
          <div
            className="prose prose-sm sm:prose prose-invert max-w-none text-gray-300 leading-relaxed font-medium space-y-6 border-b border-card-border/40 pb-16"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Related Articles Section */}
          {relatedPosts.length > 0 && (
            <section className="pt-16">
              <h2 className="text-xl font-heading font-black italic uppercase tracking-wider text-white mb-8">Artículos Sugeridos</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {relatedPosts.map((rPost) => (
                  <Link
                    key={rPost.id}
                    href={`/blog/${rPost.slug}`}
                    className="group flex gap-4 p-4 bg-light rounded-2xl border border-card-border/40 hover:bg-background/40 hover:border-primary/50 hover:shadow-lg transition-all"
                  >
                    <div className="relative w-24 h-24 bg-background border border-card-border/40 rounded-xl overflow-hidden flex-shrink-0">
                      <Image
                        src={rPost.image}
                        alt={rPost.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-between py-1">
                      <span className="text-[9px] text-primary font-tech font-bold uppercase tracking-wider">{rPost.category}</span>
                      <h3 className="text-xs sm:text-sm font-heading font-black italic uppercase tracking-wider text-white line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                        {rPost.title}
                      </h3>
                      <span className="text-[10px] text-gray-500 font-bold font-tech">{rPost.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

        </article>
      </main>

      <Footer />
    </div>
  );
}
