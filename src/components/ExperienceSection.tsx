import { BRAND } from "@/lib/constants";

export default function ExperienceSection() {
  return (
    <section
      id="a-barbearia"
      className="relative border-t border-[#F3EEE5]/10 bg-[#080808] py-16 sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Coluna Editorial de Texto */}
          <div className="lg:col-span-6 lg:pr-6">
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#C69A45] uppercase">
              A Experiência LS · {BRAND.city}
            </p>

            <h2 className="mt-4 font-serif text-[2.2rem] font-medium leading-[1.06] tracking-[-0.02em] text-[#F3EEE5] sm:mt-5 sm:text-5xl lg:text-[3.75rem]">
              Mais que um corte.
              <br />
              Uma questão de identidade.
            </h2>

            <div className="mt-6 h-px w-14 bg-[#C69A45]/70 sm:mt-8 sm:w-16" />

            <p className="mt-6 max-w-lg text-[15px] font-light leading-[1.75] text-[#F3EEE5]/80 sm:mt-8 sm:text-lg">
              Na LS Barbearia, cada atendimento é conduzido com calma, técnica
              apurada e olhar atento às proporções do seu rosto e estilo.
            </p>

            <p className="mt-4 max-w-lg text-sm font-light leading-[1.8] text-[#F3EEE5]/60 sm:mt-5 sm:text-base">
              Do alinhamento na navalha à transição suave do degradê, nosso
              compromisso é entregar consistência, conforto e presença — porque{" "}
              <span className="text-[#F3EEE5]/90">aqui, cada detalhe importa.</span>
            </p>

            <div className="mt-8 flex items-center gap-6 border-t border-[#F3EEE5]/10 pt-7 sm:mt-10 sm:gap-8 sm:pt-8">
              <div>
                <p className="font-serif text-xl font-medium text-[#F3EEE5] sm:text-2xl">
                  Precisão
                </p>
                <p className="mt-1 text-[11px] tracking-[0.12em] text-[#F3EEE5]/50 uppercase sm:text-xs">
                  Acabamento técnico
                </p>
              </div>
              <span className="h-8 w-px bg-[#F3EEE5]/12" aria-hidden="true" />
              <div>
                <p className="font-serif text-xl font-medium text-[#F3EEE5] sm:text-2xl">
                  Exclusividade
                </p>
                <p className="mt-1 text-[11px] tracking-[0.12em] text-[#F3EEE5]/50 uppercase sm:text-xs">
                  Atendimento dedicado
                </p>
              </div>
            </div>
          </div>

          {/* Fotografia Institucional Real */}
          <div className="lg:col-span-6">
            <figure className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1C1C1C]">
                <img
                  src="/images/experiencia-barbeiro.jpg"
                  alt="Profissional da LS Barbearia executando acabamento de barba com navalha"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/45 via-transparent to-transparent"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[11px] tracking-[0.18em] text-[#F3EEE5]/50 uppercase">
                <span>LS Barbearia · Limeira-SP</span>
                <span>Precisão na navalha</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
