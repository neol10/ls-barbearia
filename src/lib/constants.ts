export const BRAND = {
  name: "LS BARBEARIA",
  shortName: "LS",
  city: "Limeira-SP",
  slogan: "Aqui, cada detalhe importa.",
  whatsappUrl: "https://api.whatsapp.com/send?phone=5519991173739",
  instagramUrl: "https://www.instagram.com/lsbarbearia28/",
  instagramHandle: "@lsbarbearia28",
  mapsUrl: "https://maps.app.goo.gl/izq3bvstyrACKc6k8?g_st=ic",
} as const;

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "A Barbearia", href: "#a-barbearia" },
  { label: "Localização", href: "#localizacao" },
] as const;

export interface ServiceCategory {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    index: "01",
    title: "Corte & Degradê",
    subtitle: "Precisão de linha e transição",
    description:
      "Construção sob medida para o formato do rosto e textura do cabelo, com fade limpo e acabamento milimétrico.",
    image: "/images/corte-fade.jpg",
    imageAlt: "Corte masculino com degradê preciso realizado na LS Barbearia",
    imagePosition: "object-center",
  },
  {
    index: "02",
    title: "Barba & Navalha",
    subtitle: "Contorno e alinhamento facial",
    description:
      "Desenho limpo na navalha respeitando a simetria natural do rosto, com atenção rigorosa ao conforto e ao acabamento.",
    image: "/images/experiencia-barbeiro.jpg",
    imageAlt: "Barbeiro da LS Barbearia realizando acabamento de barba na navalha",
    imagePosition: "object-top",
  },
  {
    index: "03",
    title: "Acabamento & Freestyle",
    subtitle: "Assinatura nos detalhes",
    description:
      "Recortes precisos, alinhamento de pezinho e detalhes autorais que elevam a identidade visual do corte.",
    image: "/images/corte-freestyle.jpg",
    imageAlt: "Detalhe de degradê com acabamento freestyle feito na LS Barbearia",
    imagePosition: "object-center",
  },
  {
    index: "04",
    title: "Atendimento Completo",
    subtitle: "Ritual de cuidado masculino",
    description:
      "Corte, barba e finalização integrados em um atendimento calmo, técnico e sem pressa do início ao fim.",
    image: "/images/servico-acabamento.jpg",
    imageAlt: "Profissional executando acabamento de precisão na LS Barbearia",
    imagePosition: "object-top",
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  technique: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "fade-precisao",
    src: "/images/corte-fade.jpg",
    alt: "Degradê lateral com transição limpa e acabamento preciso",
    caption: "Transição Milimétrica",
    technique: "Low Fade · Acabamento na Navalha",
    objectPosition: "object-center",
  },
  {
    id: "freestyle-nuca",
    src: "/images/corte-freestyle.jpg",
    alt: "Corte masculino com degradê na nuca e risco geométrico limpo",
    caption: "Assinatura & Textura",
    technique: "Mid Fade · Detalhe Freestyle",
    objectPosition: "object-center",
  },
  {
    id: "taper-natural",
    src: "/images/corte-taper.jpg",
    alt: "Taper fade lateral valorizando textura natural ondulada",
    caption: "Volume & Naturalidade",
    technique: "Taper Fade · Finalização Natural",
    objectPosition: "object-top",
  },
];
