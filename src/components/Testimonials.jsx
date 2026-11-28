import { Store, MessageCircle } from "lucide-react";
import Reveal from "./Reveal.jsx";
import config from "../config.js";

export default function Testimonials() {
  return (
    <section className="bg-conexco-white py-24 sm:py-28">
      <div className="container-max section-padding">
        <Reveal className="max-w-2xl mx-auto text-center mb-14">
          <span className="eyebrow bg-conexco-blue/10 text-conexco-blue mb-5">
            Comunidad CONEXCO
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-conexco-navy leading-tight mb-4">
            Estamos en fase de prueba con bodegas del barrio.
          </h2>
          <p className="text-conexco-navy/70 text-lg">
            Todavía no publicamos testimonios: preferimos que sean reales.
            Cuando nuestras primeras tiendas lleven tiempo usando CONEXCO, sus
            experiencias van a estar aquí.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card p-8 sm:p-10 max-w-2xl mx-auto text-center">
            <div className="w-14 h-14 rounded-2xl bg-conexco-blue/10 flex items-center justify-center mx-auto mb-5">
              <Store className="w-7 h-7 text-conexco-blue" strokeWidth={1.75} />
            </div>
            <h3 className="text-xl font-bold text-conexco-navy mb-3">
              ¿Ya usas CONEXCO?
            </h3>
            <p className="text-conexco-navy/70 mb-7 max-w-md mx-auto">
              Si eres de las tiendas en prueba, cuéntanos qué tal te va. Tu
              reseña puede ser la primera de esta lista.
            </p>
            <a
              href={config.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex"
            >
              <MessageCircle className="w-4 h-4" />
              Enviar mi reseña
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
