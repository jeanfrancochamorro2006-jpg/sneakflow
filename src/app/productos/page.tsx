import { Suspense } from "react";
import CatalogClient from "./CatalogClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Catálogo de Zapatillas | SneakFlow",
  description: "Explora nuestra colección de zapatillas urbanas, deportivas y casuales. Filtra por marca, precio y categoría para encontrar tu par perfecto.",
};

export default function ProductosPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 md:pt-40">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center bg-background">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          }
        >
          <CatalogClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
