"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const [isSolid, setIsSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleHeroState = (event: Event) => {
      const customEvent = event as CustomEvent<{ passed: boolean }>;
      setIsSolid(Boolean(customEvent.detail?.passed));
    };

    const handleScrollFallback = () => {
      const nextSection = document.getElementById("a-barbearia");
      if (nextSection) {
        const nextTop = nextSection.getBoundingClientRect().top;
        setIsSolid(nextTop <= 88);
        return;
      }
      const heroEl = document.getElementById("inicio");
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      if (rect.bottom <= 88) {
        setIsSolid(true);
      } else if (window.scrollY < 40) {
        setIsSolid(false);
      }
    };

    window.addEventListener("ls-hero-state", handleHeroState);
    window.addEventListener("scroll", handleScrollFallback, { passive: true });
    handleScrollFallback();

    return () => {
      window.removeEventListener("ls-hero-state", handleHeroState);
      window.removeEventListener("scroll", handleScrollFallback);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
          isSolid || menuOpen
            ? "border-b border-[#F3EEE5]/10 bg-[#080808]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-10 md:h-20 lg:px-14">
          {/* Logo oficial LS BARBEARIA */}
          <a
            href="#inicio"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 focus-visible:outline-none md:gap-3.5"
            aria-label="LS Barbearia — Ir para o início"
          >
            <img
              src="/images/logo.jpg"
              alt="Logo oficial LS Barbearia"
              width={40}
              height={40}
              className="h-8 w-8 object-contain md:h-10 md:w-10"
            />
            <span className="font-serif text-base font-medium tracking-[0.16em] text-[#F3EEE5] uppercase sm:text-lg md:text-xl">
              {BRAND.name}
            </span>
          </a>

          {/* Navegação Desktop */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-9 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] font-normal tracking-[0.14em] text-[#F3EEE5]/80 uppercase transition-colors duration-200 hover:text-[#E6BE78]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Desktop + Botão Mobile */}
          <div className="flex items-center gap-4">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile btn-gold hidden min-h-[42px] items-center justify-center bg-[#C69A45] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#080808] uppercase sm:inline-flex"
            >
              Agendar horário
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className="btn-tactile inline-flex h-11 w-11 items-center justify-center border border-[#F3EEE5]/20 text-[#F3EEE5] lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile Compacto e Refinado */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#080808] px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[calc(env(safe-area-inset-top)+5.5rem)] transition-[opacity,transform] duration-300 lg:hidden ${
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
        style={{ transitionTimingFunction: "var(--ease-drawer)" }}
      >
        <nav aria-label="Navegação mobile" className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#F3EEE5]/10 py-4 font-serif text-2xl font-normal tracking-[0.02em] text-[#F3EEE5] transition-colors duration-200 active:text-[#E6BE78] sm:py-5 sm:text-3xl"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="space-y-4">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="btn-tactile btn-gold flex min-h-[52px] w-full items-center justify-center bg-[#C69A45] px-6 text-xs font-semibold tracking-[0.2em] text-[#080808] uppercase"
          >
            Agendar horário
          </a>
          <p className="text-center text-xs tracking-[0.2em] text-[#F3EEE5]/50 uppercase">
            {BRAND.name} · {BRAND.city}
          </p>
        </div>
      </div>
    </>
  );
}
