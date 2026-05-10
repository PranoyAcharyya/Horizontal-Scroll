"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import {
  ArrowRight,
  Sparkles,
  Globe,
  Layers,
  Mouse,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);

  useEffect(() => {
    // LENIS
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);

    // HORIZONTAL GSAP
    const sectionPin = pinRef.current;

    const containerAnimation = gsap.to(sectionPin, {
      x: () =>
        -(sectionPin.scrollWidth - window.innerWidth) + "px",
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: () => "+=" + sectionPin.offsetWidth,
        pin: true,
        scrub: 1,
      },
    });

    const cards =
      sectionPin.querySelectorAll(".gallery-card");

    cards.forEach((card) => {
      gsap.to(card, {
        scrollTrigger: {
          trigger: card,
          start: "left center",
          end: "right center",
          containerAnimation,
          toggleClass: {
            targets: card,
            className: "active",
          },
        },
      });
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const projects = [
    {
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400",
      title: "Creative Dashboard",
    },
    {
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400",
      title: "Developer Workspace",
    },
    {
      image:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1400",
      title: "AI Experience",
    },
    {
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400",
      title: "Future Interface",
    },
  ];

  return (
    <div className="bg-[#050816] text-white overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-20 overflow-hidden">
        {/* BG GLOW */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#4338ca_0%,transparent_40%)] opacity-40" />

        {/* BLUR BALLS */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-violet-500/20 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full" />

        <div className="relative z-10 max-w-7xl w-full grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 backdrop-blur-md rounded-full px-4 py-2 text-sm mb-8">
              <Sparkles size={16} />
              Modern React Experience
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight">
              Build Stunning
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                Interactive Websites
              </span>
            </h1>

            <p className="mt-8 text-lg text-white/70 leading-8 max-w-xl">
              A premium React + GSAP + Lenis landing page with
              smooth scrolling, horizontal animation, glass UI,
              and modern interactions.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="bg-white text-black px-7 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:scale-105 transition-transform">
                Get Started
                <ArrowRight size={18} />
              </button>

              <button className="border border-white/10 bg-white/5 backdrop-blur-md px-7 py-4 rounded-2xl font-semibold hover:bg-white/10 transition">
                Live Preview
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-[40px] p-6 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1400"
                alt=""
                className="rounded-[28px] w-full h-[500px] object-cover"
              />

              <div className="absolute top-10 left-10 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 text-sm">
                React + GSAP
              </div>

              <div className="absolute bottom-10 right-10 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 text-sm">
                Modern UI
              </div>
            </div>
          </div>
        </div>

        {/* SCROLL */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 text-white/60">
          <Mouse size={18} />
          <span className="text-sm">Scroll Down</span>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-32 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm">
              Features
            </p>

            <h2 className="text-4xl md:text-6xl font-black mt-4">
              Crafted For Modern Web
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* CARD */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-md hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-violet-500/20 flex items-center justify-center mb-6">
                <Sparkles size={28} />
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Smooth Animation
              </h3>

              <p className="text-white/60 leading-8">
                Smooth scrolling experience using Lenis and
                ScrollTrigger powered animation systems.
              </p>
            </div>

            {/* CARD */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-md hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-6">
                <Layers size={28} />
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Premium Design
              </h3>

              <p className="text-white/60 leading-8">
                Modern glassmorphism inspired layouts perfect
                for SaaS and portfolio websites.
              </p>
            </div>

            {/* CARD */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-md hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-pink-500/20 flex items-center justify-center mb-6">
                <Globe size={28} />
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Production Ready
              </h3>

              <p className="text-white/60 leading-8">
                Optimized structure for GitHub portfolio,
                freelance projects, and real-world deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL SECTION */}
      <section
        ref={sectionRef}
        className="relative h-screen overflow-hidden border-y border-white/10 bg-[#0d1025]"
      >
        <div
          ref={pinRef}
          className="h-screen flex items-center px-[10vw]"
        >
          {/* TITLE */}
          <div className="min-w-[700px] pr-[8vw]">
            <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-4">
              Showcase
            </p>

            <h2 className="text-6xl md:text-8xl font-black leading-none">
              Horizontal
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                Scroll Effect
              </span>
            </h2>
          </div>

          {/* CARDS */}
          {projects.map((project, index) => (
            <div
              key={index}
              className="gallery-card min-w-[85vw] lg:min-w-[50vw] px-[3vw] opacity-40 scale-90 transition-all duration-500"
            >
              <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl">
                <img
                  src={project.image}
                  alt=""
                  className="w-full h-[70vh] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <div className="absolute bottom-8 left-8">
                  <p className="text-white/60 mb-2">
                    Project 0{index + 1}
                  </p>

                  <h3 className="text-3xl font-bold">
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-40 px-6 lg:px-20 overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#312e81_0%,transparent_50%)] opacity-30" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            Ready To Create
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              Something Amazing?
            </span>
          </h2>

          <p className="mt-8 text-lg text-white/60 leading-8 max-w-2xl mx-auto">
            Push this project to GitHub, deploy on Vercel,
            and use it as your premium portfolio starter.
          </p>

          <button className="mt-12 bg-white text-black px-8 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-transform inline-flex items-center gap-3">
            Launch Project
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* ACTIVE CLASS */}
      <style>
        {`
          .gallery-card.active{
            opacity:1;
            transform:scale(1);
          }
        `}
      </style>
    </div>
  );
}