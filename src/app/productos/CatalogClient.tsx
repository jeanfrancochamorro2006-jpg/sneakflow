"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, ArrowUpDown, X, ShoppingBag } from "lucide-react";
import { products, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

export default function CatalogClient() {
  const searchParams = useSearchParams();
  const { addToCart } = useCart();

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedBrand, setSelectedBrand] = useState("Todos");
  const [maxPrice, setMaxPrice] = useState(760);
  const [sortBy, setSortBy] = useState("popular");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Load URL parameters if any (from Category Card click)
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
    const filterParam = searchParams.get("filter");
    if (filterParam === "Oferta") {
      // Pre-filter with offers (converted roughly from $130 to S/. 494)
      setMaxPrice(494);
    }
  }, [searchParams]);

  // Unique list of brands for filtering
  const brands = useMemo(() => {
    const uniqueBrands = new Set(products.map(p => p.brand.split(" ")[0])); // Get main brand name
    return ["Todos", ...Array.from(uniqueBrands)];
  }, []);

  // Filtered and Sorted products
  const processedProducts = useMemo(() => {
    let result = [...products];

    // Search query filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== "Todos") {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrand !== "Todos") {
      result = result.filter(p => p.brand.toLowerCase().includes(selectedBrand.toLowerCase()));
    }

    // Price filter (Soles comparison)
    result = result.filter(p => (p.price * 3.8) <= maxPrice);

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-desc") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // popular (default)
      result.sort((a, b) => (b.tag === "Popular" ? 1 : 0) - (a.tag === "Popular" ? 1 : 0));
    }

    return result;
  }, [searchQuery, selectedCategory, selectedBrand, maxPrice, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("Todos");
    setSelectedBrand("Todos");
    setMaxPrice(760);
    setSortBy("popular");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-background text-foreground">
      
      {/* Page Title */}
      <div className="mb-10 text-center lg:text-left border-b border-card-border pb-6">
        <h1 className="text-3xl font-heading font-black text-white uppercase tracking-tight">Catálogo de Zapatillas</h1>
        <p className="text-xs text-gray-500 font-semibold mt-2">
          Descubre {processedProducts.length} modelos listos para elevar tu comodidad y estilo.
        </p>
      </div>

      {/* Main Grid: Sidebar + Products */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-8">
          <div className="flex justify-between items-center pb-4 border-b border-card-border">
            <h2 className="text-xs font-heading font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <SlidersHorizontal className="w-4.5 h-4.5 text-primary" />
              Filtros
            </h2>
            <button
              onClick={handleResetFilters}
              className="text-[10px] font-bold uppercase tracking-widest text-primary hover:text-primary-hover hover:underline transition-all cursor-pointer"
            >
              Limpiar filtros
            </button>
          </div>

          {/* Search bar */}
          <div className="space-y-2">
            <h3 className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Buscar</h3>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar modelo..."
                className="w-full bg-light text-xs text-white px-4 py-2.5 pl-10 rounded-xl focus:outline-none border border-transparent focus:border-card-border font-semibold placeholder-gray-600"
              />
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-3 text-gray-500 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-2.5">
            <h3 className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Categorías</h3>
            <div className="flex flex-col gap-1.5">
              {["Todos", "Sport", "Urban", "Casual", "Retro"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left text-xs py-2 px-3 rounded-lg font-bold font-tech uppercase tracking-wider transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-primary/10 text-primary border-l-2 border-primary"
                      : "text-gray-400 hover:bg-light hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div className="space-y-2.5">
            <h3 className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Marca</h3>
            <div className="flex flex-col gap-1.5">
              {brands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`text-left text-xs py-2 px-3 rounded-lg font-bold font-tech uppercase tracking-wider transition-all cursor-pointer ${
                    selectedBrand === brand
                      ? "bg-primary/10 text-primary border-l-2 border-primary"
                      : "text-gray-400 hover:bg-light hover:text-white"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Precio Máximo</h3>
              <span className="text-xs font-tech font-bold text-white">S/. {maxPrice}</span>
            </div>
            <input
              type="range"
              min="190"
              max="760"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary bg-light h-1.5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-600 font-bold uppercase font-tech">
              <span>Min: S/. 190</span>
              <span>Max: S/. 760</span>
            </div>
          </div>
        </aside>

        {/* Catalog Main Panel */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Controls top-bar (sorting and mobile filters button) */}
          <div className="flex items-center justify-between bg-light p-4 rounded-2xl border border-card-border/80">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-background hover:bg-gray-800 text-white border border-card-border px-4 py-2 rounded-xl text-xs font-bold transition-all"
            >
              <SlidersHorizontal className="w-4 h-4 text-primary" />
              Filtros
            </button>

            {/* Results count (hidden on mobile search) */}
            <span className="hidden sm:inline text-[10px] text-gray-500 font-semibold uppercase tracking-wider font-tech">
              {processedProducts.length} Resultados
            </span>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4.5 h-4.5 text-gray-500 hidden sm:inline" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-background border border-card-border text-xs font-bold text-white px-3 py-2 rounded-xl focus:outline-none focus:border-primary cursor-pointer uppercase font-tech"
              >
                <option value="popular">Popularidad</option>
                <option value="price-asc">Precio: Bajo a Alto</option>
                <option value="price-desc">Precio: Alto a Bajo</option>
                <option value="rating-desc">Valoración</option>
              </select>
            </div>
          </div>

          {/* Empty state */}
          {processedProducts.length === 0 ? (
            <div className="text-center py-20 bg-light rounded-3xl border border-dashed border-card-border flex flex-col items-center">
              <SlidersHorizontal className="w-12 h-12 text-gray-600 mb-4" />
              <p className="text-lg font-heading font-black text-white uppercase">No se encontraron productos</p>
              <p className="text-xs text-gray-500 font-semibold mt-1">Prueba a limpiar o ajustar tus criterios de búsqueda.</p>
              <button
                onClick={handleResetFilters}
                className="mt-6 bg-primary hover:bg-primary-hover text-white text-xs font-bold py-3 px-6 rounded-xl shadow-md transition-all cursor-pointer uppercase tracking-wider"
              >
                Limpiar todos los filtros
              </button>
            </div>
          ) : (
            /* Products Grid (Falabella Compact Style) */
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {processedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Slide-in Filters */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-xs bg-background h-full p-6 flex flex-col justify-between shadow-2xl border-r border-card-border animate-slide-in">
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-card-border">
              <h2 className="text-sm font-heading font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-primary" />
                Filtros
              </h2>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 hover:bg-light rounded-full text-gray-500 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Scrollable Filters */}
            <div className="flex-grow overflow-y-auto py-6 space-y-6">
              {/* Search */}
              <div className="space-y-2">
                <h3 className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Buscar</h3>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar modelo..."
                    className="w-full bg-light text-xs text-white px-4 py-2.5 pl-10 rounded-xl focus:outline-none border border-transparent focus:border-card-border font-semibold"
                  />
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-2">
                <h3 className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Categorías</h3>
                <div className="flex flex-wrap gap-2">
                  {["Todos", "Sport", "Urban", "Casual", "Retro"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-xs px-3.5 py-2 rounded-xl font-bold font-tech uppercase tracking-wider transition-all cursor-pointer ${
                        selectedCategory === cat
                          ? "bg-primary text-white"
                          : "bg-light text-gray-400 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand */}
              <div className="space-y-2">
                <h3 className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Marca</h3>
                <div className="flex flex-wrap gap-2">
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`text-xs px-3.5 py-2 rounded-xl font-bold font-tech uppercase tracking-wider transition-all cursor-pointer ${
                        selectedBrand === brand
                          ? "bg-primary text-white"
                          : "bg-light text-gray-400 hover:text-white"
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Precio Máximo</h3>
                  <span className="text-xs font-tech font-bold text-white">S/. {maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="190"
                  max="760"
                  step="10"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-card-border flex gap-3">
              <button
                onClick={handleResetFilters}
                className="w-1/2 bg-light hover:bg-gray-800 text-gray-300 hover:text-white text-xs font-bold py-3 rounded-xl transition-all cursor-pointer uppercase tracking-wider"
              >
                Limpiar
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-1/2 bg-primary hover:bg-primary-hover text-white text-xs font-bold py-3 rounded-xl shadow-md transition-all cursor-pointer uppercase tracking-wider"
              >
                Aplicar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
