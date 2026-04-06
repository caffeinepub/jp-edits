import { PointMaterial, Points } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { ChevronDown, Play } from "lucide-react";
import { Suspense, useRef } from "react";
import { SiInstagram, SiX, SiYoutube } from "react-icons/si";
import type * as THREE from "three";

function FloatingParticles() {
  const ref = useRef<THREE.Points>(null!);

  const count = 800;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 2.5 + Math.random() * 3;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.05;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.1;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#a855f7"
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  );
}

function CyanParticles() {
  const ref = useRef<THREE.Points>(null!);
  const count = 400;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = -state.clock.elapsedTime * 0.03;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#22d3ee"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

const socialLinks = [
  { icon: SiYoutube, href: "#", label: "YouTube", color: "text-red-500" },
  { icon: SiInstagram, href: "#", label: "Instagram", color: "text-pink-400" },
  { icon: SiX, href: "#", label: "X (Twitter)", color: "text-foreground" },
];

export default function HeroSection() {
  const handleGetEdit = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = document.querySelector("#about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handlePricing = () => {
    const el = document.querySelector("#pricing");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay gradient */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.085 0.025 285 / 0.55) 0%, oklch(0.06 0.02 285 / 0.85) 70%, oklch(0.05 0.015 285 / 0.95) 100%)",
        }}
      />

      {/* Three.js canvas overlay */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <Suspense fallback={null}>
            <FloatingParticles />
            <CyanParticles />
          </Suspense>
        </Canvas>
      </div>

      {/* Left social rail */}
      <div className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-4">
        {socialLinks.map(({ icon: Icon, href, label, color }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            data-ocid="nav.link"
            className={`${color} opacity-60 hover:opacity-100 transition-all hover:scale-125 hover:drop-shadow-lg`}
          >
            <Icon size={18} />
          </a>
        ))}
      </div>

      {/* Right social rail */}
      <div className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-4">
        {socialLinks.map(({ icon: Icon, href, label, color }) => (
          <a
            key={`right-${label}`}
            href={href}
            aria-label={label}
            data-ocid="nav.link"
            className={`${color} opacity-60 hover:opacity-100 transition-all hover:scale-125 hover:drop-shadow-lg`}
          >
            <Icon size={18} />
          </a>
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full neon-border text-xs font-semibold tracking-[0.3em] uppercase text-neon-purple animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-neon-purple animate-pulse" />
          Anime Editor
        </div>

        {/* Name headline */}
        <h1
          className="font-orbitron font-black uppercase mb-3 leading-none"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 5rem)",
            background:
              "linear-gradient(135deg, #22d3ee 0%, #3b82f6 40%, #a855f7 80%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 30px rgba(168, 85, 247, 0.4))",
          }}
        >
          JAINISH PANCHASARA
        </h1>

        {/* Sub headline */}
        <p
          className="font-exo font-light tracking-[0.2em] uppercase mb-2 text-muted-foreground"
          style={{ fontSize: "clamp(0.85rem, 2.5vw, 1.1rem)" }}
        >
          13-Year-Old Pro Anime Editor
        </p>

        <p
          className="font-exo text-muted-foreground mb-8 max-w-xl mx-auto"
          style={{ fontSize: "clamp(0.9rem, 2vw, 1rem)" }}
        >
          Crafting epic AMVs, battle montages & emotional edits that hit
          different. Every frame is a masterpiece.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            type="button"
            data-ocid="hero.primary_button"
            onClick={handleGetEdit}
            className="gradient-btn text-white font-semibold px-8 py-3.5 rounded-full flex items-center gap-3 font-exo text-sm uppercase tracking-wider"
          >
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/20">
              <Play className="w-3.5 h-3.5 fill-white" />
            </span>
            Watch Showreel
          </button>

          <button
            type="button"
            data-ocid="hero.secondary_button"
            onClick={handlePricing}
            className="px-8 py-3.5 rounded-full border border-neon-purple/50 text-neon-purple font-exo font-semibold text-sm uppercase tracking-wider hover:bg-neon-purple/10 transition-all"
          >
            View Pricing
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="w-5 h-1.5 rounded-full bg-neon-purple" />
          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-center gap-8 sm:gap-12">
          {(
            [
              { val: "50+", label: "Edits Made" },
              { val: "13", label: "Years Young" },
              { val: "100%", label: "Passion Driven" },
            ] as const
          ).map(({ val, label }) => (
            <div key={label} className="text-center">
              <p className="font-orbitron font-bold text-2xl gradient-text">
                {val}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-0.5">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={handleScroll}
        data-ocid="hero.button"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-muted-foreground hover:text-foreground transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}
