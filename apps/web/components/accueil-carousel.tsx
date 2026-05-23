"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type TextSlide = {
  main: string;
  title: string;
  description: string;
  image: string;
};

const textSlides: [TextSlide, ...TextSlide[]] = [
  {
    main: "PEJY FANDRAISANA",
    title: "Pejy fandraisana",
    description: "Tongasoa eto amin'ny tranokalan'ny Fiangonana FJKM Kebeka - Kanada.",
    image: "/images/fjkm.jpg",
  },
  {
    main: "FJKM KEBEKA",
    title: "Fiangonana mivavaka sy manompo",
    description: "Miaraha aminay amin'ny fanompoam-pivavahana sy ny asa fanompoana.",
    image: "/images/fjkm.jpg",
  },
  {
    main: "FIOMBONANA",
    title: "Miorena tsara, aza miova",
    description: "Hafatra, fampaherezana, ary vaovao ho an'ny ankohonan'ny finoana.",
    image: "/images/fjkm.jpg",
  },
];

export function AccueilCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const activeTextSlide = textSlides[activeSlide] ?? textSlides[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % textSlides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  const showPreviousSlide = () => {
    setActiveSlide((currentSlide) =>
      currentSlide === 0 ? textSlides.length - 1 : currentSlide - 1
    );
  };

  const showNextSlide = () => {
    setActiveSlide((currentSlide) => (currentSlide + 1) % textSlides.length);
  };

  return (
    <section
      className="relative isolate mb-8 min-h-[520px] overflow-hidden rounded-lg bg-[var(--foreground)] text-white shadow-xl max-[700px]:mb-6 max-[700px]:min-h-[460px]"
      aria-label="Pejy fandraisana"
    >
      {textSlides.map((slide, index) => (
        <div
          key={slide.title}
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-opacity duration-700",
            index === activeSlide ? "opacity-100" : "opacity-0"
          )}
          style={{ backgroundImage: `url(${slide.image})` }}
          aria-hidden={index !== activeSlide}
        />
      ))}

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.78),rgba(0,0,0,0.38),rgba(0,0,0,0.1))]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="relative z-10 flex min-h-[520px] max-w-[760px] flex-col justify-end gap-5 p-10 max-[700px]:min-h-[460px] max-[700px]:p-6">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-white/75">
          {activeTextSlide.main}
        </p>
        <h1 className="text-[clamp(36px,5vw,64px)] font-extrabold leading-none text-white">
          {activeTextSlide.title}
        </h1>
        <p className="max-w-[560px] text-lg leading-7 text-white/85 max-[700px]:text-base">
          {activeTextSlide.description}
        </p>

        <div className="mt-4 flex items-center gap-3">
          <Button
            type="button"
            size="icon"
            variant="secondary"
            className="rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25 hover:text-white"
            onClick={showPreviousSlide}
            aria-label="Sary teo aloha"
            title="Sary teo aloha"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="secondary"
            className="rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25 hover:text-white"
            onClick={showNextSlide}
            aria-label="Sary manaraka"
            title="Sary manaraka"
          >
            <ChevronRight aria-hidden="true" />
          </Button>

          <div className="ml-2 flex gap-2" aria-label="Slides">
            {textSlides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  index === activeSlide ? "w-8 bg-white" : "w-2.5 bg-white/45"
                )}
                onClick={() => setActiveSlide(index)}
                aria-label={`Afficher la slide ${index + 1}`}
                aria-current={index === activeSlide}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
