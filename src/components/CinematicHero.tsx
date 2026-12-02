"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BRAND } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

type VideoMode = "desktop" | "mobile";

export default function CinematicHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Scrims localizados por fase
  const scrimLeftRef = useRef<HTMLDivElement | null>(null);
  const scrimRightRef = useRef<HTMLDivElement | null>(null);
  const scrimBottomRef = useRef<HTMLDivElement | null>(null);

  // Blocos das 4 fases
  const phase1Ref = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const phase2Ref = useRef<HTMLDivElement | null>(null);
  const phase3Ref = useRef<HTMLDivElement | null>(null);
  const phase4Ref = useRef<HTMLDivElement | null>(null);

  // Refs de controle fino de seeking (sem re-renders durante o scroll)
  const durationRef = useRef<number>(8);
  const lastTargetTimeRef = useRef<number>(-1);
  const pendingTimeRef = useRef<number | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const [videoMode, setVideoMode] = useState<VideoMode | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Detecta viewport (desktop vs mobile) e prefers-reduced-motion no client
  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMode = () => {
      setVideoMode(mobileQuery.matches ? "mobile" : "desktop");
    };
    const updateMotion = () => {
      setReducedMotion(motionQuery.matches);
    };

    updateMode();
    updateMotion();

    mobileQuery.addEventListener("change", updateMode);
    motionQuery.addEventListener("change", updateMotion);

    return () => {
      mobileQuery.removeEventListener("change", updateMode);
      motionQuery.removeEventListener("change", updateMotion);
    };
  }, []);

  // Aplica um tempo ao vídeo evitando seeks redundantes e enfileirando durante seeking ativo
  const seekVideoTo = (targetTime: number) => {
    const video = videoRef.current;
    if (!video || video.readyState < 1) return;

    const dur = durationRef.current || video.duration || 8;
    const clamped = Math.min(Math.max(targetTime, 0), Math.max(dur - 0.02, 0));

    if (
      lastTargetTimeRef.current >= 0 &&
      Math.abs(clamped - lastTargetTimeRef.current) < 0.012
    ) {
      return;
    }

    if (video.seeking) {
      pendingTimeRef.current = clamped;
      return;
    }

    lastTargetTimeRef.current = clamped;
    pendingTimeRef.current = null;
    try {
      video.currentTime = clamped;
    } catch {
      // Ignora erro transitório antes do primeiro frame decodificado
    }
  };

  // Listeners estáveis do elemento <video> (sem reinicializar currentTime em canplaythrough)
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion || videoFailed) return;

    lastTargetTimeRef.current = -1;
    pendingTimeRef.current = null;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
      }
      // Sincroniza imediatamente com o progresso atual da timeline (caso recarregado no meio do scroll)
      const currentProgress = timelineRef.current?.progress() ?? 0;
      seekVideoTo(currentProgress * durationRef.current);
    };

    const handleSeeked = () => {
      if (pendingTimeRef.current !== null) {
        const nextTime = pendingTimeRef.current;
        pendingTimeRef.current = null;
        seekVideoTo(nextTime);
      }
    };

    // Desbloqueio silencioso de decodificação de vídeo no Safari iOS no primeiro toque
    const unlockIOSVideo = () => {
      if (!video) return;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            video.pause();
            const currentProgress = timelineRef.current?.progress() ?? 0;
            seekVideoTo(currentProgress * durationRef.current);
          })
          .catch(() => {
            // Silencioso: navegador já permite seek sem play prévio
          });
      }
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata, { once: true });
    video.addEventListener("seeked", handleSeeked);
    window.addEventListener("touchstart", unlockIOSVideo, {
      once: true,
      passive: true,
    });

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("seeked", handleSeeked);
      window.removeEventListener("touchstart", unlockIOSVideo);
    };
  }, [videoMode, reducedMotion, videoFailed]);

  // ÚNICA TIMELINE MESTRE GSAP + SCROLLTRIGGER (fonte única de verdade para vídeo + frases + scrims)
  useGSAP(
    () => {
      if (!videoMode || reducedMotion || videoFailed || !sectionRef.current) {
        return;
      }

      const isMobile = videoMode === "mobile";

      // Estados iniciais determinísticos das fases
      gsap.set(phase1Ref.current, {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
      });
      gsap.set(scrollCueRef.current, {
        autoAlpha: 1,
        y: 0,
      });
      gsap.set([phase2Ref.current, phase3Ref.current, phase4Ref.current], {
        autoAlpha: 0,
        y: 22,
        filter: "blur(4px)",
      });
      gsap.set(phase4Ref.current, { pointerEvents: "none" });

      gsap.set(scrimLeftRef.current, { opacity: isMobile ? 0 : 0.85 });
      gsap.set(scrimRightRef.current, { opacity: 0 });
      gsap.set(scrimBottomRef.current, { opacity: isMobile ? 0.55 : 0.35 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => (isMobile ? "+=2600" : "+=3400"),
          pin: true,
          pinSpacing: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onLeave: () => {
            window.dispatchEvent(
              new CustomEvent("ls-hero-state", { detail: { passed: true } })
            );
          },
          onEnterBack: () => {
            window.dispatchEvent(
              new CustomEvent("ls-hero-state", { detail: { passed: false } })
            );
          },
        },
        onUpdate: () => {
          const p = tl.progress();
          const dur = durationRef.current || 8;
          seekVideoTo(p * dur);

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${p})`;
          }
        },
      });

      timelineRef.current = tl;

      // Garante duração exata de 1.0 na timeline mestre para mapeamento 0% -> 100%
      tl.to({}, { duration: 1 }, 0);

      // ─── FASE 01 (0% a 22%) ───
      // Indicador "Role para explorar" desaparece logo nos primeiros 10%
      tl.to(
        scrollCueRef.current,
        {
          autoAlpha: 0,
          y: -10,
          duration: 0.08,
          ease: "power2.out",
        },
        0.04
      );

      // Saída elegante da Fase 01 (16% -> 22%)
      tl.to(
        phase1Ref.current,
        {
          autoAlpha: 0,
          y: isMobile ? -10 : -18,
          filter: "blur(3px)",
          duration: 0.06,
          ease: "power2.inOut",
        },
        0.16
      );

      // ─── FASE 02 (22% a 48%) ───
      // Entrada da Fase 02 (23% -> 29%)
      tl.to(
        phase2Ref.current,
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.06,
          ease: "power2.out",
        },
        0.23
      );

      if (isMobile) {
        tl.to(scrimBottomRef.current, { opacity: 0.88, duration: 0.06 }, 0.22);
      }

      // Saída da Fase 02 (42% -> 48%)
      tl.to(
        phase2Ref.current,
        {
          autoAlpha: 0,
          y: -18,
          filter: "blur(3px)",
          duration: 0.06,
          ease: "power2.inOut",
        },
        0.42
      );

      // ─── FASE 03 (48% a 75%) ───
      // No desktop, alterna o scrim para a direita acompanhando o close-up da lâmina dourada
      if (!isMobile) {
        tl.to(scrimLeftRef.current, { opacity: 0.15, duration: 0.06 }, 0.46);
        tl.to(scrimRightRef.current, { opacity: 0.85, duration: 0.06 }, 0.48);
      }

      // Entrada da Fase 03 (49% -> 55%)
      tl.to(
        phase3Ref.current,
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.06,
          ease: "power2.out",
        },
        0.49
      );

      // Saída da Fase 03 (69% -> 75%)
      tl.to(
        phase3Ref.current,
        {
          autoAlpha: 0,
          y: -18,
          filter: "blur(3px)",
          duration: 0.06,
          ease: "power2.inOut",
        },
        0.69
      );

      // ─── FASE 04 (75% a 100%) ───
      // Revelação final: logo LS ao fundo + máquina na base à direita.
      // Scrim localizado preserva 100% do logo LS e o brilho da máquina.
      if (!isMobile) {
        tl.to(scrimRightRef.current, { opacity: 0, duration: 0.07 }, 0.72);
        tl.to(scrimLeftRef.current, { opacity: 0.5, duration: 0.07 }, 0.74);
        tl.to(scrimBottomRef.current, { opacity: 0.85, duration: 0.07 }, 0.74);
      } else {
        tl.to(scrimBottomRef.current, { opacity: 0.94, duration: 0.07 }, 0.74);
      }

      // Entrada da Fase 04 (76% -> 84%)
      tl.to(
        phase4Ref.current,
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          pointerEvents: "auto",
          duration: 0.08,
          ease: "power2.out",
        },
        0.76
      );

      // Garante posicionamento exato no frame inicial ao montar
      seekVideoTo(0);

      return () => {
        timelineRef.current = null;
      };
    },
    {
      scope: sectionRef,
      dependencies: [videoMode, reducedMotion, videoFailed],
      revertOnUpdate: true,
    }
  );

  // Fallback estático elegante para prefers-reduced-motion ou falha no vídeo
  if (reducedMotion || videoFailed) {
    const fallbackImg =
      videoMode === "mobile"
        ? "/videos/hero-mobile-final.jpg"
        : "/videos/hero-web-final.jpg";

    return (
      <section
        id="inicio"
        className="relative flex min-h-[100dvh] w-full items-end overflow-hidden bg-[#080808]"
      >
        <img
          src={fallbackImg}
          alt="LS Barbearia — Máquina profissional preta e dourada e identidade oficial"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/45 to-[#080808]/30"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 sm:px-10 md:pb-24">
          <p className="mb-4 text-xs font-medium tracking-[0.28em] text-[#E6BE78] uppercase">
            {BRAND.name} · {BRAND.city}
          </p>
          <h1 className="hero-text-shadow font-serif text-5xl font-medium leading-[1.02] tracking-[-0.02em] text-[#F3EEE5] sm:text-6xl md:text-7xl">
            Aqui, cada
            <br />
            detalhe importa.
          </h1>
          <p className="mt-5 max-w-md text-base font-light leading-relaxed text-[#F3EEE5]/85 sm:text-lg">
            Sua melhor versão começa na LS.
          </p>
          <div className="mt-8">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile btn-gold inline-flex min-h-[48px] items-center justify-center bg-[#C69A45] px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#080808] uppercase"
            >
              Agende seu horário
            </a>
          </div>
        </div>
      </section>
    );
  }

  const videoSrc =
    videoMode === "mobile"
      ? "/videos/hero-mobile.mp4"
      : videoMode === "desktop"
        ? "/videos/hero-web.mp4"
        : null;

  const posterSrc =
    videoMode === "mobile"
      ? "/videos/hero-mobile-poster.jpg"
      : "/videos/hero-web-poster.jpg";

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Apresentação cinematográfica LS Barbearia"
      className="relative h-[100svh] w-full overflow-hidden bg-[#080808] md:h-[100dvh]"
    >
      {/* Vídeo exclusivo para o dispositivo atual (nunca carrega desktop e mobile juntos) */}
      {videoSrc && (
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          muted
          playsInline
          preload="auto"
          disableRemotePlayback
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
      )}

      {/* Gradiente superior permanente e discreto para legibilidade do Header transparente */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-44 bg-gradient-to-b from-[#080808]/88 via-[#080808]/45 to-transparent md:h-32"
      />

      {/* Scrim localizado à esquerda (Desktop Fases 01, 02 e 04) */}
      <div
        ref={scrimLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[56%] bg-gradient-to-r from-[#080808]/88 via-[#080808]/45 to-transparent md:block"
      />

      {/* Scrim localizado à direita (Desktop Fase 03) */}
      <div
        ref={scrimRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[52%] bg-gradient-to-l from-[#080808]/88 via-[#080808]/45 to-transparent md:block"
      />

      {/* Scrim localizado inferior (protege leitura na base sem escurecer o topo/logo LS) */}
      <div
        ref={scrimBottomRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[50%] bg-gradient-to-t from-[#080808]/95 via-[#080808]/55 to-transparent md:h-[44%]"
      />

      {/* ─── CAMADA DE NARRATIVA CINEMATOGRÁFICA ─── */}
      <div className="relative z-20 mx-auto h-full w-full max-w-7xl px-5 sm:px-10 lg:px-14">
        {/* FASE 01 — 0% a 22% */}
        <div
          ref={phase1Ref}
          className="pointer-events-none absolute inset-x-5 top-[calc(env(safe-area-inset-top)+6.75rem)] sm:inset-x-10 md:inset-x-auto md:left-10 md:top-1/2 md:max-w-xl md:-translate-y-1/2 lg:left-14"
        >
          <p className="mb-2.5 text-[10px] font-medium tracking-[0.3em] text-[#E6BE78] uppercase sm:mb-3.5 sm:text-xs">
            {BRAND.name}
          </p>
          <h1 className="hero-text-shadow font-serif text-[clamp(2.2rem,9.8vw,3.4rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#F3EEE5] md:text-6xl lg:text-[4.6rem]">
            O estilo começa
            <br />
            nos detalhes.
          </h1>
        </div>

        {/* Indicador "Role para explorar" */}
        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col items-center gap-2.5 md:bottom-10 md:gap-3"
        >
          <span className="text-[10px] font-medium tracking-[0.26em] text-[#F3EEE5]/85 uppercase sm:text-[11px]">
            Role para explorar
          </span>
          <span className="block h-6 w-px bg-gradient-to-b from-[#E6BE78] to-transparent md:h-8" />
        </div>

        {/* FASE 02 — 22% a 48% */}
        <div
          ref={phase2Ref}
          className="pointer-events-none absolute inset-x-5 bottom-[max(2.25rem,env(safe-area-inset-bottom))] sm:inset-x-10 md:inset-x-auto md:bottom-auto md:left-10 md:top-1/2 md:max-w-lg md:-translate-y-1/2 lg:left-14"
        >
          <h2 className="hero-text-shadow font-serif text-[clamp(2.15rem,9.2vw,3.3rem)] font-medium leading-[1.04] tracking-[-0.02em] text-[#F3EEE5] md:text-6xl lg:text-[4.4rem]">
            Eleve seu padrão.
          </h2>
          <p className="hero-text-shadow mt-3 max-w-xs text-sm font-light leading-relaxed tracking-[0.02em] text-[#F3EEE5]/90 sm:mt-4 sm:max-w-sm sm:text-base md:text-lg">
            Mais que um corte. Uma experiência.
          </p>
        </div>

        {/* FASE 03 — 48% a 75% */}
        <div
          ref={phase3Ref}
          className="pointer-events-none absolute inset-x-5 bottom-[max(2.25rem,env(safe-area-inset-bottom))] sm:inset-x-10 md:inset-x-auto md:bottom-auto md:right-10 md:top-1/2 md:max-w-md md:-translate-y-1/2 md:text-right lg:right-14"
        >
          <h2 className="hero-text-shadow font-serif text-[clamp(2.25rem,9.5vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[#F3EEE5] md:text-6xl lg:text-[4.5rem]">
            Precisão.
            <br />
            Técnica.
            <br />
            <span className="text-[#E6BE78]">Identidade.</span>
          </h2>
        </div>

        {/* FASE 04 — 75% a 100% (Posicionada para preservar logo LS no fundo e máquina à direita) */}
        <div
          ref={phase4Ref}
          className="absolute inset-x-5 bottom-[max(1.75rem,env(safe-area-inset-bottom))] sm:inset-x-10 md:bottom-14 md:left-10 md:right-auto md:max-w-md lg:bottom-16 lg:left-14"
        >
          <h2 className="hero-text-shadow font-serif text-[clamp(2.1rem,9vw,3.2rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#F3EEE5] md:text-5xl lg:text-[4.1rem]">
            Aqui, cada
            <br />
            detalhe importa.
          </h2>
          <p className="hero-text-shadow mt-2.5 max-w-xs text-sm font-light leading-relaxed text-[#F3EEE5]/90 sm:mt-3.5 sm:max-w-sm sm:text-base">
            Sua melhor versão começa na LS.
          </p>
          <div className="mt-5 sm:mt-6">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile btn-gold inline-flex min-h-[48px] w-full items-center justify-center bg-[#C69A45] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#080808] uppercase sm:w-auto sm:px-8"
            >
              Agende seu horário
            </a>
          </div>
        </div>
      </div>

      {/* Barra de progresso cinematográfica ultrafina (1px GPU scaleX) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-[#F3EEE5]/10"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#C69A45]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </section>
  );
}
