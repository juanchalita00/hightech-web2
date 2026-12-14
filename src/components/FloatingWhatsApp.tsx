"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { responsePromise } from "@/lib/public-facts";
import { track } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/whatsapp";

const href = whatsappUrl("Hola, estoy revisando la web de HIGHTECH Polarizados.");
const seenKey = "hightech-wa-bubble";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(seenKey) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    setShowBubble(true);
    const timer = window.setTimeout(() => {
      setShowBubble(false);
      try {
        sessionStorage.setItem(seenKey, "1");
      } catch {
        /* sin almacenamiento: el globo solo se oculta */
      }
    }, 5000);
    return () => window.clearTimeout(timer);
  }, []);

  // Un solo WhatsApp por pantalla: si un botón de WhatsApp de la página (data-wa-inline) está a la vista,
  // el flotante se esconde (CSS en globals.css, :root[data-wa-inline-in-view]).
  useEffect(() => {
    const html = document.documentElement;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        if (visible.size > 0) html.setAttribute("data-wa-inline-in-view", "");
        else html.removeAttribute("data-wa-inline-in-view");
      },
      { threshold: 0 },
    );
    document.querySelectorAll("[data-wa-inline]").forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      html.removeAttribute("data-wa-inline-in-view");
    };
  }, [pathname]);

  return (
    <div className="float-whatsapp">
      {showBubble ? <small>{responsePromise}</small> : null}
      <a
        href={href}
        onClick={() => track("whatsapp_started", { source_page: "floating", cta_position: "FLOATING" })}
      >
        WhatsApp
      </a>
    </div>
  );
}
