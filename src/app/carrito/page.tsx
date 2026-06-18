"use client";

import Link from "next/link";
import Image from "next/image";
import { Trash2, MessageCircle, Plus, Minus, ArrowLeft, ShoppingCart, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CarritoPage() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();

  const shippingCost: number = 0; // Envío Gratis
  const totalCost = cartTotal + shippingCost;

  const handleSendOrder = () => {
    if (cartItems.length === 0) return;

    let messageText = `Hola SneakFlow, me gustaría realizar el siguiente pedido de zapatillas:\n\n`;

    cartItems.forEach((item) => {
      messageText += `* ${item.quantity}x ${item.product.name} (${item.product.brand}) - S/. ${(item.product.price * item.quantity * 3.8).toFixed(2)}\n`;
    });

    messageText += `\n*Subtotal:* S/. ${(cartTotal * 3.8).toFixed(2)}`;
    messageText += `\n*Envío:* ${shippingCost === 0 ? "Gratis" : `S/. ${(shippingCost * 3.8).toFixed(2)}`}`;
    messageText += `\n*Total a pagar:* S/. ${(totalCost * 3.8).toFixed(2)}`;
    messageText += `\n\nPor favor, confírmenme la disponibilidad para coordinar el pago y la entrega.`;

    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/51999999999?text=${encodedText}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-grow pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex items-center gap-3 mb-10 border-b border-card-border pb-6">
            <Link
              href="/productos"
              className="p-2 hover:bg-light rounded-full text-gray-500 hover:text-white transition-all cursor-pointer"
              aria-label="Volver al catálogo"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-heading font-black text-white uppercase tracking-tight">Tu Carrito de Compras</h1>
              <p className="text-xs text-gray-500 font-semibold mt-1">Revisa y coordina tu pedido por WhatsApp.</p>
            </div>
          </div>

          {cartItems.length === 0 ? (
            /* Empty State */
            <div className="text-center py-20 bg-light rounded-3xl border border-card-border flex flex-col items-center max-w-2xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-background border border-card-border text-gray-500 flex items-center justify-center mb-6 shadow-sm">
                <ShoppingCart className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-heading font-black text-white uppercase">Tu carrito está vacío</h2>
              <p className="text-xs text-gray-500 font-semibold mt-2 max-w-sm">
                Añade zapatillas exclusivas desde nuestro catálogo para comenzar a armar tu pedido.
              </p>
              <Link
                href="/productos"
                className="mt-8 inline-flex items-center justify-center bg-white hover:bg-gray-200 text-black font-bold py-3 px-8 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md"
              >
                Explorar Catálogo
              </Link>
            </div>
          ) : (
            /* Cart Grid: Items list + Summary Panel */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Items List */}
              <div className="lg:col-span-8 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex flex-col sm:flex-row items-center justify-between gap-6 p-5 bg-light rounded-2xl border border-card-border/60 hover:shadow-2xl hover:shadow-black/20 transition-all"
                  >
                    {/* Image and Name */}
                    <div className="flex items-center gap-5 w-full sm:w-auto">
                      <div className="relative w-20 h-20 bg-[#0c0d11]/80 rounded-xl overflow-hidden p-2 flex items-center justify-center flex-shrink-0 border border-card-border/40">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          width={72}
                          height={72}
                          className="object-contain"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] text-primary font-bold uppercase tracking-widest font-tech">
                          {item.product.brand}
                        </span>
                        <h3 className="text-sm font-heading font-black text-white uppercase leading-tight">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-gray-500 font-semibold">
                          Precio unitario: S/. {(item.product.price * 3.8).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Quantity controls and Total price */}
                    <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto">
                      
                      {/* Quantity Selector */}
                      <div className="flex items-center bg-background border border-card-border rounded-xl px-1">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-2 text-gray-500 hover:text-white cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-black text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="p-2 text-gray-500 hover:text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Item Total Price */}
                      <div className="text-right w-24">
                        <span className="text-base font-tech font-bold text-white block">
                          S/. {(item.product.price * item.quantity * 3.8).toFixed(2)}
                        </span>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 text-gray-500 hover:text-red-500 rounded-lg hover:bg-gray-800 transition-all cursor-pointer"
                        aria-label="Eliminar producto"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>

                    </div>
                  </div>
                ))}

                {/* Empty Cart option */}
                <div className="flex justify-between items-center pt-2">
                  <Link
                    href="/productos"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-white transition-all uppercase tracking-wider font-tech"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Seguir Comprando
                  </Link>
                  <button
                    onClick={clearCart}
                    className="text-xs font-bold text-red-500 hover:text-red-400 hover:underline transition-all cursor-pointer uppercase tracking-wider font-tech"
                  >
                    Vaciar Carrito
                  </button>
                </div>
              </div>

              {/* Right Column: Checkout Summary Panel */}
              <div className="lg:col-span-4 bg-light p-6 sm:p-8 rounded-3xl border border-card-border space-y-6">
                <h2 className="text-xs font-heading font-bold uppercase tracking-wider text-white border-b border-card-border pb-4">
                  Resumen de la Orden
                </h2>

                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-semibold text-gray-500 font-tech uppercase">
                    <span>Subtotal</span>
                    <span className="text-white font-bold font-tech">S/. {(cartTotal * 3.8).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold text-gray-500 font-tech uppercase">
                    <span>Costo de Envío</span>
                    <span className="text-green-500 font-bold uppercase font-tech">Gratis</span>
                  </div>
                  <div className="border-t border-card-border pt-4 flex justify-between">
                    <span className="text-sm font-heading font-black text-white uppercase">Total</span>
                    <span className="text-xl font-tech font-bold text-white">S/. {(totalCost * 3.8).toFixed(2)}</span>
                  </div>
                </div>

                {/* Order via WhatsApp */}
                <button
                  onClick={handleSendOrder}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-hover text-white font-bold py-4 px-6 rounded-2xl text-xs uppercase tracking-widest transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  Solicitar pedido por WhatsApp
                </button>

                {/* Guarantee check info */}
                <div className="bg-background p-4 rounded-xl border border-card-border flex items-start gap-3">
                  <ShieldCheck className="w-7 h-7 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="text-[10px] font-heading font-bold text-white uppercase tracking-wider">Compra 100% Segura</h4>
                    <p className="text-[10px] text-gray-500 font-semibold leading-relaxed mt-0.5">
                      Coordinamos el método de pago (Yape/Plin, transferencia o contraentrega) y dirección directamente contigo.
                    </p>
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
