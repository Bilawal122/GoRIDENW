"use client";

import { useEffect, useState } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { site, telLink, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/cn";

export function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed right-4 md:right-6 bottom-4 md:bottom-6 z-40 flex flex-col gap-3 transition-all duration-500",
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      )}
    >
      <a
        href={whatsappLink(`Hi ${site.name} — I'd like to enquire about renting.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        className="group/fab relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] hover:scale-110 transition-transform"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="pointer-events-none absolute right-full mr-3 hidden md:block whitespace-nowrap bg-ink text-paper text-xs uppercase tracking-[0.12em] px-3 py-1.5 rounded-full opacity-0 group-hover/fab:opacity-100 transition-opacity">
          WhatsApp
        </span>
      </a>
      <a
        href={telLink}
        aria-label={`Call ${site.contact.phoneDisplay}`}
        className="group/fab relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] hover:scale-110 transition-transform"
      >
        <Phone className="h-5 w-5" />
        <span className="pointer-events-none absolute right-full mr-3 hidden md:block whitespace-nowrap bg-ink text-paper text-xs uppercase tracking-[0.12em] px-3 py-1.5 rounded-full opacity-0 group-hover/fab:opacity-100 transition-opacity">
          Call now
        </span>
      </a>
    </div>
  );
}
