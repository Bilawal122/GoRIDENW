"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { navItems, site, telLink } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "backdrop-blur-xl bg-paper/70 border-b border-paper-line py-2"
            : "bg-transparent py-4"
        )}
      >
        <div className="container-page flex items-center justify-between">
          <Link
            href="/"
            className="group/logo relative inline-flex items-center gap-3"
            aria-label={`${site.name} home`}
          >
            <span className="font-display text-2xl md:text-3xl uppercase tracking-tight leading-none">
              Go<span className="text-[var(--brand-yellow-deep)]">Ride</span>
            </span>
            <span className="hidden md:inline-block h-1 w-8 bg-ink rounded-full group-hover/logo:w-12 transition-all duration-500" />
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <MagneticButton key={item.href} strength={0.2}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative px-4 py-2 text-sm uppercase tracking-[0.12em] font-medium transition-colors",
                      active ? "text-ink" : "text-ink/65 hover:text-ink"
                    )}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-[var(--brand-yellow-deep)]" />
                    )}
                  </Link>
                </MagneticButton>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href={telLink}
              className="hidden lg:inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-ink/70 transition-colors"
            >
              <Phone className="h-4 w-4" />
              {site.contact.phoneDisplay}
            </Link>
            <Button href="/contact" variant="ink" size="sm" withArrow>
              Get a car
            </Button>
          </div>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-[70] md:hidden transition-[opacity,visibility] duration-500",
          open ? "opacity-100 visible" : "opacity-0 invisible"
        )}
      >
        <div
          className="absolute inset-0 bg-ink/60 backdrop-blur-md"
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-full max-w-sm bg-paper p-6 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl uppercase">
              Go<span className="text-[var(--brand-yellow-deep)]">Ride</span>
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-display text-5xl uppercase py-3 hover:text-[var(--brand-yellow-deep)] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-3 pt-8">
            <Button href={telLink} variant="ink" className="w-full" withArrow>
              Call {site.contact.phoneDisplay}
            </Button>
            <Button href="/contact" variant="primary" className="w-full" withArrow>
              Enquire now
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
