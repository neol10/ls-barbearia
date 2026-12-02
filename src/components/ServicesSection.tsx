"use client";

import { useState } from "react";
import { BRAND, SERVICE_CATEGORIES } from "@/lib/constants";

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICE_CATEGORIES[activeIndex];

  return (
    <section
      id="servicos"
      className="relative border-t border-[#F3EEE5]/10 bg-[#0D0D0D] py-16 sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        {/* Cabeçalho da seção */}
        <div className="flex flex-col justify-between gap-5 pb-10 lg:flex-row lg:items-end lg:gap-6 lg:pb-20">
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#C69A45] uppercase">
              Serviços
            </p>
            <h2 className="mt-3.5 font-serif text-[2.2rem] font-medium leading-[1.06] tracking-[-0.02em] text-[#F3EEE5] sm:mt-4 sm:text-5xl lg:text-[3.5rem]">
              Ofício em cada traço.
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-[#F3EEE5]/65 sm:text-base">
            Especialidades pensadas para manter seu visual alinhado com técnica
            contemporânea e acabamento impecável.
          </p>
        </div>

        {/* Grade Editorial: Lista com divisórias finas + Fotografia real */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#F3EEE5]/12 border-y border-[#F3EEE5]/12">
              {SERVICE_CATEGORIES.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div key={service.index} className="group">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      aria-expanded={isActive}
                      className="flex w-full items-start gap-4 py-6 text-left transition-colors duration-200 sm:gap-8 sm:py-8"
                    >
                      <span
                        className={`mt-1 font-sans text-xs tracking-[0.2em] transition-colors duration-200 sm:mt-1.5 ${
                          isActive ? "text-[#E6BE78]" : "text-[#F3EEE5]/35"
                        }`}
                      >
                        {service.index}
                      </span>

                      <div className="flex-1">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                          <h3
                            className={`font-serif text-2xl font-medium tracking-[-0.01em] transition-colors duration-200 sm:text-3xl ${
                              isActive
                                ? "text-[#F3EEE5]"
                                : "text-[#F3EEE5]/70 group-hover:text-[#F3EEE5]"
                            }`}
                          >
                            {service.title}
                          </h3>
                          <span className="text-[10px] tracking-[0.16em] text-[#F3EEE5]/45 uppercase sm:text-[11px]">
                            {service.subtitle}
                          </span>
                        </div>

                        <p className="mt-2.5 max-w-xl text-sm font-light leading-relaxed text-[#F3EEE5]/65 sm:mt-3 sm:text-[15px]">
                          {service.description}
                        </p>

                        {/* Foto inline no mobile para o serviço ativo */}
                        {isActive && (
                          <div className="mt-5 aspect-[4/3] w-full overflow-hidden bg-[#1C1C1C] lg:hidden">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              loading="lazy"
                              className={`h-full w-full object-cover ${
                                service.imagePosition ?? "object-center"
                              }`}
                            />
                          </div>
                        )}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 sm:mt-10">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile btn-outline-ivory inline-flex min-h-[48px] w-full items-center justify-center border border-[#F3EEE5]/25 px-7 py-3 text-xs font-medium tracking-[0.18em] text-[#F3EEE5] uppercase sm:w-auto"
              >
                Consultar disponibilidade
              </a>
            </div>
          </div>

          {/* Moldura fotográfica editorial fixa no desktop */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1C1C1C]">
                {SERVICE_CATEGORIES.map((service, idx) => (
                  <img
                    key={service.index}
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                      service.imagePosition ?? "object-center"
                    } ${idx === activeIndex ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent"
                />
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                  <div>
                    <p className="text-[11px] tracking-[0.22em] text-[#E6BE78] uppercase">
                      {activeService.index} · Especialidade
                    </p>
                    <p className="mt-1 font-serif text-2xl text-[#F3EEE5]">
                      {activeService.title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
