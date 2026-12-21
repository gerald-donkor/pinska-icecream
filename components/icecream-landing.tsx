"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { FlavorScoop, IceCreamCone } from "@/components/ice-cream-art";

const flavors = [
  {
    name: "Strawberry Dream",
    description: "Roasted strawberries, sweet cream, and a pinch of sea salt.",
    tag: "Bestseller",
    color: "#F76C8A",
    accent: "#FFF9F0",
    background: "#FFF0F3",
  },
  {
    name: "Pistachio Cloud",
    description: "Toasted pistachios and vanilla bean with a buttery finish.",
    tag: "Crowd favorite",
    color: "#A8C686",
    accent: "#2D1B16",
    background: "#F1F7E9",
  },
  {
    name: "Midnight Chocolate",
    description: "Dark chocolate, cocoa nib crunch, and extra-rich cream.",
    tag: "Rich & dark",
    color: "#6B4032",
    accent: "#F6C85F",
    background: "#F4EAE4",
  },
  {
    name: "Mango Sunrise",
    description: "Alphonso mango and lemon sorbet with a sunny squeeze.",
    tag: "Dairy-free",
    color: "#F6C85F",
    accent: "#E8793E",
    background: "#FFF6DF",
  },
];

const values = [
  "Small-batch",
  "Real fruit",
  "Dairy-free options",
  "No artificial nonsense",
  "Made with joy",
];

const stats = [
  { value: "12", label: "rotating flavors" },
  { value: "100%", label: "real fruit" },
  { value: "0", label: "artificial nonsense" },
];

function ValueGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden ? true : undefined}>
      {values.map((value) => (
        <span key={value} className="flex items-center gap-6 px-6 text-sm font-black uppercase tracking-[0.18em]">
          {value}
          <span aria-hidden="true" className="text-xl">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function IcecreamLanding() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from("[data-hero-reveal]", {
          y: 36,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.1,
        })
        .from(
          "[data-hero-art]",
          { scale: 0.88, rotation: -5, autoAlpha: 0, duration: 1 },
          "-=0.55",
        );

      gsap.to("[data-float]", {
        y: -14,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.35,
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 48,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.to("[data-marquee]", {
        xPercent: -50,
        duration: 24,
        repeat: -1,
        ease: "none",
      });
    }, container);

    return () => context.revert();
  }, []);

  return (
    <div ref={container} id="top" className="overflow-hidden bg-cream text-chocolate">
      <header className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 text-sm font-black tracking-[0.22em]" aria-label="Pinska Icecream home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-chocolate font-serif text-lg italic text-cream">
            P
          </span>
          PINSKA
        </a>
        <nav className="hidden items-center gap-8 text-sm font-semibold md:flex" aria-label="Main navigation">
          <a className="transition-colors hover:text-strawberry" href="#flavors">
            Flavors
          </a>
          <a className="transition-colors hover:text-strawberry" href="#story">
            Our story
          </a>
          <a className="transition-colors hover:text-strawberry" href="#visit">
            Visit us
          </a>
        </nav>
        <a
          href="#flavors"
          className="rounded-full bg-chocolate px-5 py-3 text-sm font-bold text-cream transition-transform hover:-translate-y-0.5"
        >
          Find your flavor <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-2 lg:px-8 lg:pb-28 lg:pt-16">
          <div className="relative z-10">
            <p data-hero-reveal className="inline-flex items-center gap-2 rounded-full border border-chocolate/20 bg-white/60 px-4 py-2 text-xs font-black uppercase tracking-[0.18em]">
              <span className="h-2 w-2 rounded-full bg-strawberry" />
              Small-batch · Big happiness
            </p>
            <h1 className="mt-7 text-5xl font-black leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-7xl xl:text-8xl">
              <span data-hero-reveal className="block">
                Life is short.
              </span>
              <span data-hero-reveal className="mt-2 block font-serif font-medium italic tracking-normal text-strawberry">
                Eat the ice cream.
              </span>
            </h1>
            <p data-hero-reveal className="mt-7 max-w-xl text-lg leading-8 text-chocolate/70">
              Dreamy scoops, real fruit, and tiny happy moments. Meet the ice cream that turns an ordinary day into a very good one.
            </p>
            <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#flavors"
                className="rounded-full bg-strawberry px-7 py-4 text-sm font-black text-chocolate shadow-soft transition-transform hover:-translate-y-1"
              >
                Explore flavors <span aria-hidden="true">→</span>
              </a>
              <a
                href="#story"
                className="rounded-full border-2 border-chocolate px-7 py-3.5 text-sm font-black transition-colors hover:bg-chocolate hover:text-cream"
              >
                Our story
              </a>
            </div>
            <div data-hero-reveal className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-cream bg-pistachio text-xs font-black">P</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-cream bg-butter text-xs font-black">M</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-cream bg-strawberry text-xs font-black">S</span>
              </div>
              <div>
                <p className="text-sm font-black tracking-wide text-caramel" aria-label="Five out of five stars">
                  ★★★★★
                </p>
                <p className="text-xs font-semibold text-chocolate/60">Loved by 2,000+ happy scoopers</p>
              </div>
            </div>
          </div>

          <div data-hero-art className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute inset-8 rounded-full bg-butter/70" />
            <div data-float className="absolute -left-2 top-20 h-20 w-20 rounded-full bg-pistachio/80 sm:left-4" />
            <IceCreamCone className="relative z-10 w-full drop-shadow-2xl" />
            <div data-float className="absolute right-0 top-8 z-20 rotate-6 rounded-2xl border-2 border-chocolate bg-cream px-4 py-3 shadow-soft sm:right-4">
              <p className="text-[10px] font-black uppercase tracking-[0.18em]">New drop</p>
              <p className="mt-1 font-serif text-lg italic">Pistachio Cloud</p>
            </div>
            <div data-float className="absolute bottom-16 left-0 z-20 -rotate-6 rounded-full border-2 border-chocolate bg-butter px-5 py-3 text-sm font-black sm:left-4">
              100% happy
            </div>
          </div>
        </section>

        <section className="overflow-hidden border-y-2 border-chocolate bg-butter py-4" aria-label="What makes Pinska special">
          <div data-marquee className="flex w-max">
            <ValueGroup />
            <ValueGroup hidden />
          </div>
        </section>

        <section id="flavors" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-24 lg:px-8 lg:py-32">
          <div data-reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-strawberry">The flavor lineup</p>
              <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] sm:text-5xl">Pick your happy.</h2>
            </div>
            <p className="max-w-md text-base leading-7 text-chocolate/65">
              Four house favorites, churned slowly and scooped generously. There is no wrong answer here.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {flavors.map((flavor, index) => (
              <article
                key={flavor.name}
                data-reveal
                className="group flex min-h-[430px] flex-col rounded-[2rem] border-2 border-chocolate p-6 transition-transform duration-300 hover:-translate-y-2"
                style={{ backgroundColor: flavor.background }}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-black tracking-[0.18em]">0{index + 1}</span>
                  <span className="rounded-full border border-chocolate/20 px-3 py-1 text-[10px] font-black uppercase tracking-wider">
                    {flavor.tag}
                  </span>
                </div>
                <FlavorScoop
                  color={flavor.color}
                  accent={flavor.accent}
                  className="mx-auto my-6 w-40 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
                />
                <div className="mt-auto">
                  <h3 className="font-serif text-2xl font-bold">{flavor.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-chocolate/70">{flavor.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="story" className="scroll-mt-8 border-y-2 border-chocolate bg-chocolate text-cream">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
            <div data-reveal className="relative overflow-hidden rounded-[2.5rem] bg-strawberry p-8 sm:p-12">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-butter/70" />
              <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-pistachio/70" />
              <FlavorScoop color="#F76C8A" accent="#F6C85F" className="relative mx-auto w-64 drop-shadow-xl sm:w-72" />
              <div className="relative mt-8 rounded-2xl bg-cream p-6 text-chocolate shadow-soft">
                <p className="font-serif text-xl italic leading-8">“The secret ingredient is making people smile.”</p>
                <p className="mt-3 text-xs font-black uppercase tracking-[0.18em]">— Nonna Pinska</p>
              </div>
            </div>

            <div data-reveal className="flex flex-col justify-center">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-butter">Our story</p>
              <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
                Made in small batches.
                <span className="mt-2 block font-serif font-medium italic text-strawberry">Made with big love.</span>
              </h2>
              <p className="mt-7 max-w-xl text-base leading-8 text-cream/70">
                Pinska started with one family recipe, a well-loved ice cream maker, and a belief that the best things are made slowly. Today, every batch still gets our full attention.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-cream/20 pt-8">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-black text-butter sm:text-4xl">{stat.value}</p>
                    <p className="mt-2 text-xs font-semibold leading-5 text-cream/60">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="visit" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-24 lg:px-8 lg:py-32">
          <div data-reveal className="relative overflow-hidden rounded-[2.5rem] border-2 border-chocolate bg-pistachio px-6 py-16 text-center sm:px-12 lg:py-20">
            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-cream/50" />
            <div className="absolute -bottom-20 -right-12 h-56 w-56 rounded-full bg-butter/70" />
            <div className="relative">
              <p className="text-xs font-black uppercase tracking-[0.2em]">Come for the cone, stay for the joy</p>
              <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Your new favorite flavor is waiting.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-chocolate/70">
                Grab a cone, bring a friend, and let the good times churn.
              </p>
              <a
                href="#flavors"
                className="mt-9 inline-flex rounded-full bg-chocolate px-8 py-4 text-sm font-black text-cream shadow-soft transition-transform hover:-translate-y-1"
              >
                Explore all flavors <span aria-hidden="true" className="ml-2">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-chocolate">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <a href="#top" className="text-sm font-black tracking-[0.22em]">
            PINSKA
          </a>
          <p className="text-sm text-chocolate/60">Small-batch joy, served with a smile.</p>
          <nav className="flex gap-5 text-sm font-bold" aria-label="Footer navigation">
            <a href="#flavors">Flavors</a>
            <a href="#story">Story</a>
            <a href="#top">Back to top ↑</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
