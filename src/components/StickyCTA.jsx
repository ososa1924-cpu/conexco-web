import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import config from "../config.js";

// ============================================================
// CTA FIJO EN MÓVIL
// ------------------------------------------------------------
// Barra inferior con el botón principal que aparece cuando el
// hero ya salió de la pantalla (regla de conversión: en el
// celular el botón de solicitar siempre está a mano).
// Solo se muestra en pantallas pequeñas (oculto en lg+).
// ============================================================
export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={
        "lg:hidden fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 " +
        (visible ? "translate-y-0" : "translate-y-full")
      }
      aria-hidden={!visible}
    >
      <div className="bg-conexco-navy/95 backdrop-blur-lg border-t border-white/10 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a
          href={config.storeDownloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary w-full"
          tabIndex={visible ? 0 : -1}
        >
          <MessageCircle className="w-4 h-4" />
          Solicitar app por WhatsApp
        </a>
      </div>
    </div>
  );
}
