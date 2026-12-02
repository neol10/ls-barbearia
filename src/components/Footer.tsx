import { BRAND } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-[#F3EEE5]/10 bg-[#080808] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          {/* Logo oficial e cidade */}
          <div className="flex items-center gap-4">
            <img
              src="/images/logo.jpg"
              alt="Logo oficial LS Barbearia"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <div>
              <p className="font-serif text-lg font-medium tracking-[0.16em] text-[#F3EEE5] uppercase">
                {BRAND.name}
              </p>
              <p className="mt-0.5 text-xs tracking-[0.14em] text-[#F3EEE5]/50 uppercase">
                {BRAND.city} · {BRAND.slogan}
              </p>
            </div>
          </div>

          {/* Links oficiais */}
          <div className="flex flex-wrap items-center gap-7 text-xs tracking-[0.16em] text-[#F3EEE5]/70 uppercase">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-[#E6BE78]"
            >
              Instagram
            </a>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-[#E6BE78]"
            >
              WhatsApp
            </a>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-[#E6BE78]"
            >
              Localização
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#F3EEE5]/8 pt-6 text-[11px] tracking-[0.12em] text-[#F3EEE5]/40 sm:flex-row sm:items-center">
          <p>{BRAND.name} — {BRAND.city}</p>
          <p>Desenvolvido por NEWNEO.</p>
        </div>
      </div>
    </footer>
  );
}
