import { motion } from "framer-motion";
import {
  Sparkles,
  TrendingUp,
  Users,
  AlertTriangle,
  PackageX,
  Truck,
  ShoppingCart,
  Tag,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import config from "../config.js";
import DynamicBackground from "./DynamicBackground.jsx";

function PhoneFrame({ children, className = "" }) {
  return (
    <div
      className={
        "relative w-[240px] sm:w-[260px] rounded-[2.5rem] border-[6px] border-conexco-navy/80 bg-conexco-navy shadow-soft overflow-hidden " +
        className
      }
    >
      <div className="absolute top-0 inset-x-0 h-6 flex items-center justify-center z-10">
        <div className="w-20 h-4 bg-conexco-navy rounded-b-2xl" />
      </div>
      <div className="bg-white h-[500px] pt-6">{children}</div>
    </div>
  );
}

function TiendaScreen() {
  return (
    <div className="h-full flex flex-col px-4 pb-4 pt-3 text-conexco-navy">
      <div className="mb-3">
        <p className="text-sm font-bold">¡Hola, Juan!</p>
        <p className="text-[11px] text-conexco-navy/50">Bodega El Progreso</p>
      </div>

      {/* Héroe real del dashboard: VENTAS DE HOY + semana + mes */}
      <div className="bg-conexco-navy rounded-2xl p-4 mb-3 text-white">
        <div className="flex items-center gap-1.5 mb-1">
          <TrendingUp className="w-3.5 h-3.5 text-conexco-green" />
          <p className="text-[10px] tracking-[0.15em] text-white/70 font-semibold">
            VENTAS DE HOY
          </p>
        </div>
        <p className="text-2xl font-bold">$125.80</p>
        <div className="flex items-center mt-3 pt-3 border-t border-white/10 text-[10px]">
          <div className="flex-1">
            <p className="text-white/50 mb-0.5">Semana</p>
            <p className="font-semibold">$640.00</p>
          </div>
          <div className="w-px h-7 bg-white/20" />
          <div className="flex-1 pl-3">
            <p className="text-white/50 mb-0.5">Mes</p>
            <p className="font-semibold">$2.450</p>
          </div>
        </div>
      </div>

      {/* "Necesita atención" real */}
      <div className="grid grid-cols-2 gap-2.5 mb-2.5">
        <div className="bg-conexco-gray rounded-xl p-3">
          <Users className="w-4 h-4 text-conexco-blue mb-1.5" />
          <p className="text-[10px] text-conexco-navy/50">Cuentas por cobrar</p>
          <p className="text-sm font-bold">$1.284</p>
        </div>
        <div className="bg-conexco-gray rounded-xl p-3">
          <AlertTriangle className="w-4 h-4 text-amber-500 mb-1.5" />
          <p className="text-[10px] text-conexco-navy/50">Stock bajo</p>
          <p className="text-sm font-bold">7</p>
        </div>
        <div className="bg-conexco-gray rounded-xl p-3">
          <PackageX className="w-4 h-4 text-red-500 mb-1.5" />
          <p className="text-[10px] text-conexco-navy/50">Agotados</p>
          <p className="text-sm font-bold">3</p>
        </div>
        <div className="bg-conexco-gray rounded-xl p-3">
          <Truck className="w-4 h-4 text-conexco-navy/60 mb-1.5" />
          <p className="text-[10px] text-conexco-navy/50">A proveedores</p>
          <p className="text-sm font-bold">$310</p>
        </div>
      </div>

      {/* Navegación real de la app Tienda */}
      <div className="mt-auto flex items-center justify-around pt-3 border-t border-conexco-gray">
        {["Inicio", "Inventario", "+", "Publicar", "Más"].map((label, i) => (
          <div
            key={label}
            className={
              "text-[9px] font-medium " +
              (i === 2
                ? "w-8 h-8 rounded-full bg-conexco-green text-white flex items-center justify-center text-base -mt-1"
                : i === 0
                  ? "text-conexco-navy font-semibold"
                  : "text-conexco-navy/40")
            }
          >
            {i === 2 ? "+" : label}
          </div>
        ))}
      </div>
    </div>
  );
}

function ClienteScreen() {
  return (
    <div className="h-full flex flex-col px-4 pb-4 pt-3 text-conexco-navy">
      <p className="text-sm font-bold mb-3">CONEXCO Cliente</p>

      {/* Home real: tarjeta navy con nombre, tienda y saldo de crédito */}
      <div className="bg-conexco-navy rounded-2xl p-4 mb-3 text-white">
        <p className="text-base font-bold leading-tight">María Pérez</p>
        <p className="text-[11px] text-white/60 mb-2">Bodega El Progreso</p>
        <p className="text-[10px] text-white/70 mb-0.5">Tu saldo de crédito</p>
        <p className="text-2xl font-bold text-red-300">$23.50</p>
        <p className="text-[10px] text-emerald-300 mt-1">Disponible: $76.50</p>
      </div>

      <div className="border border-conexco-navy/25 rounded-xl py-2.5 flex items-center justify-center gap-2 text-[12px] font-semibold mb-3">
        <ShoppingCart className="w-3.5 h-3.5" />
        Pedir por WhatsApp
      </div>

      <div className="bg-white border border-conexco-gray rounded-xl p-3 mb-3 flex items-start gap-2.5">
        <Tag className="w-4 h-4 text-conexco-green shrink-0 mt-0.5" />
        <div className="min-w-0">
          <p className="text-[12px] font-semibold">Ofertas de las tiendas</p>
          <p className="text-[10px] text-conexco-navy/50 leading-snug">
            Promociones de todas las bodegas, con un toque las pides por
            WhatsApp
          </p>
        </div>
        <ChevronRight className="w-3.5 h-3.5 text-conexco-navy/40 shrink-0 mt-1 ml-auto" />
      </div>

      <p className="text-[11px] font-semibold mb-1.5">Historial</p>
      <div className="space-y-1.5">
        <div className="flex justify-between text-[11px]">
          <span className="text-conexco-navy/70">Compra a crédito</span>
          <span className="font-semibold text-conexco-blue">$4.50</span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-conexco-navy/70">Abono</span>
          <span className="font-semibold text-conexco-green">-$10.00</span>
        </div>
      </div>

      {/* Navegación real de la app Cliente */}
      <div className="mt-auto flex items-center justify-around pt-3 border-t border-conexco-gray">
        {["Inicio", "Comprar", "Cerca", "Pedidos", "Cuenta"].map((label, i) => (
          <div
            key={label}
            className={
              "text-[9px] font-medium " +
              (i === 0
                ? "text-conexco-navy font-semibold"
                : "text-conexco-navy/40")
            }
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative bg-conexco-navy overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28"
    >
      <DynamicBackground variant="hero" />

      <div className="container-max section-padding relative grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6"
          >
            <span className="eyebrow bg-white/8 text-white/90 border border-white/15 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-conexco-green" />
              La tecnología que conecta tu negocio con tu comunidad
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white leading-[1.08] tracking-tight mb-6"
          >
            Tu negocio bajo control.{" "}
            <span className="text-conexco-green">Tus clientes</span> más cerca.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/70 text-base sm:text-lg leading-relaxed mb-9 max-w-xl"
          >
            Controla ventas, inventario, fiados y caja desde tu celular. Tus
            clientes consultan su saldo y hacen pedidos. Todo conectado, sin
            internet obligatorio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 mb-6"
          >
            <a href={config.storeDownloadUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle className="w-4 h-4" />
              Solicitar CONEXCO Tienda
            </a>
            <a href={config.storeWindowsUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary-light">
              <MessageCircle className="w-4 h-4" />
              Solicitar para PC
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="text-white/65 text-sm font-medium"
          >
            Enviamos la app por WhatsApp. Android y Windows.
          </motion.p>
        </div>

        <div className="relative flex justify-center lg:justify-end items-center min-h-[560px]">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 lg:right-4 top-4 animate-float z-10"
          >
            <PhoneFrame>
              <TiendaScreen />
            </PhoneFrame>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-conexco-navy text-white text-xs font-semibold px-4 py-2 rounded-full shadow-soft whitespace-nowrap">
              Versión Tienda
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 lg:-left-4 bottom-0 animate-float-delayed"
          >
            <PhoneFrame>
              <ClienteScreen />
            </PhoneFrame>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-conexco-green text-white text-xs font-semibold px-4 py-2 rounded-full shadow-soft whitespace-nowrap">
              Versión Cliente
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
