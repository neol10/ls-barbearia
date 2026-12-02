import { BRAND, GALLERY_ITEMS } from "@/lib/constants";

export default function GallerySection() {
  return (
    <section
      id="galeria"
      className="relative border-t border-[#F3EEE5]/10 bg-[#080808] py-16 sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        {/* Cabeçalho Editorial */}
        <div className="flex flex-col justify-between gap-4 pb-10 md:flex-row md:items-end md:gap-6 lg:pb-20">
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#C69A45] uppercase">
              Galeria
            </p>
            <h2 className="mt-3.5 font-serif text-[2.2rem] font-medium leading-[1.06] tracking-[-0.02em] text-[#F3EEE5] sm:mt-4 sm:text-5xl lg:text-[3.5rem]">
              O padrão visto de perto.
            </h2>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.18em] text-[#E6BE78] uppercase transition-opacity duration-200 hover:opacity-80"
          >
            Instagram {BRAND.instagramHandle}
          </a>
        </div>

        {/* Grade Editorial Assimétrica (Fotos reais dos cortes) */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-7 lg:gap-10">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`gallery-card group ${
                idx === 1 ? "md:mt-12" : ""
              }`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1C1C1C]">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={`gallery-media h-full w-full object-cover ${
                    item.objectPosition ?? "object-center"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border border-[#F3EEE5]/8"
                />
              </div>

              <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#F3EEE5]/10 pt-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span className="font-serif text-xl font-medium text-[#F3EEE5]">
                  {item.caption}
                </span>
                <span className="text-[10px] tracking-[0.14em] text-[#F3EEE5]/50 uppercase sm:text-[11px]">
                  {item.technique}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
