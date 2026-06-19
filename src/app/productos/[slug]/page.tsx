import { products } from "@/data/products";
import ProductDetailClient from "./ProductDetailClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);
  
  if (!product) {
    return {
      title: "Producto no encontrado | SneakFlow",
    };
  }

  return {
    title: `${product.name} | SneakFlow`,
    description: product.description,
    openGraph: {
      title: `${product.name} | SneakFlow Premium`,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 md:pt-40">
        <ProductDetailClient product={product} />
      </main>
      <Footer />
    </div>
  );
}
