import { BRAND } from "@/lib/constants";

export default function BookingSection() {
  return (
    <section
      id="localizacao"
      className="relative overflow-hidden border-t border-[#F3EEE5]/10 bg-[#080808] py-20 sm:py-32 lg:py-44"
    >
      {/* Atmosfera real da barbearia em plano de fundo controlado */}
      <img
        src="/images/ambiente-ls.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/75 to-[#080808]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-10">
        <p className="text-[11px] font-medium tracking-[0.3em] text-[#E6BE78] uppercase">
          {BRAND.name} · {BRAND.city}
        </p>

        <h2 className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.03] tracking-[-0.02em] text-[#F3EEE5] sm:mt-6 sm:text-6xl lg:text-[4.75rem]">
          Sua melhor versão
          <br />
          começa aqui.
        </h2>

        <p className="mx-auto mt-6 max-w-md text-sm font-light leading-relaxed text-[#F3EEE5]/75 sm:text-base">
          Reserve seu horário diretamente pelo WhatsApp ou trace sua rota até a
          LS Barbearia em {BRAND.city}.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile btn-gold inline-flex min-h-[50px] w-full items-center justify-center bg-[#C69A45] px-9 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#080808] uppercase sm:w-auto"
          >
            Agendar meu horário
          </a>

          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile btn-outline-ivory inline-flex min-h-[50px] w-full items-center justify-center border border-[#F3EEE5]/30 px-9 py-3.5 text-xs font-medium tracking-[0.2em] text-[#F3EEE5] uppercase sm:w-auto"
          >
            Como chegar
          </a>
        </div>
      </div>
    </section>
  );
}
