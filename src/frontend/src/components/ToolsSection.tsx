import { useEffect, useRef } from "react";

const tools = [
  {
    name: "CapCut",
    description:
      "My go-to for fast, polished edits. CapCut lets me layer effects, sync beats, and add cinematic transitions with precision.",
    icon: "🎬",
    color: "oklch(0.62 0.26 295)",
    highlights: ["Beat Sync", "Speed Ramps", "Transitions", "Color Grading"],
  },
  {
    name: "Alight Motion",
    description:
      "Where the real magic happens. Alight Motion gives me frame-by-frame control, keyframe animation, and advanced visual effects for pro-level AMVs.",
    icon: "✨",
    color: "oklch(0.72 0.22 195)",
    highlights: [
      "Keyframe Animation",
      "Glitch FX",
      "Motion Blur",
      "VFX Layers",
    ],
  },
];

export default function ToolsSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll(".reveal-tool");
            let i = 0;
            for (const el of reveals) {
              (el as HTMLElement).style.animationDelay = `${i * 0.15}s`;
              el.classList.add("animate-slide-up");
              i++;
            }
          }
        }
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="tools" ref={ref} className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.72 0.22 195 / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="reveal-tool opacity-0 text-xs font-semibold tracking-[0.3em] uppercase text-neon-cyan mb-3">
            My Arsenal
          </p>
          <h2 className="reveal-tool opacity-0 font-orbitron font-black text-3xl sm:text-4xl uppercase gradient-text mb-4">
            Tools I Use
          </h2>
          <div
            className="reveal-tool opacity-0 w-16 h-0.5 mx-auto mb-4"
            style={{ background: "linear-gradient(90deg, #a855f7, #22d3ee)" }}
          />
          <p className="reveal-tool opacity-0 text-muted-foreground text-sm max-w-md mx-auto">
            Professional-grade mobile editing tools that power every JP Edits
            production.
          </p>
        </div>

        {/* Tools cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {tools.map(({ name, description, icon, color, highlights }) => (
            <div
              key={name}
              className="reveal-tool opacity-0 glass-card rounded-2xl p-8 group relative overflow-hidden hover:scale-[1.02] transition-all duration-300"
            >
              {/* Glow accent */}
              <div
                className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 pointer-events-none blur-3xl"
                style={{ background: color, transform: "translate(30%, -30%)" }}
              />

              {/* Icon + name */}
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${color} 0%, transparent 100%)`,
                    boxShadow: `0 0 24px ${color}40`,
                    border: `1px solid ${color}40`,
                  }}
                >
                  {icon}
                </div>
                <div>
                  <h3
                    className="font-orbitron font-black text-2xl"
                    style={{ color }}
                  >
                    {name}
                  </h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">
                    Editing App
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {description}
              </p>

              {/* Feature tags */}
              <div className="flex flex-wrap gap-2">
                {highlights.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: `${color}15`,
                      color,
                      border: `1px solid ${color}40`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="reveal-tool opacity-0 text-center mt-10">
          <p className="text-muted-foreground text-sm">
            Combining both tools, I create{" "}
            <span className="text-neon-purple font-semibold">
              cinematic-quality anime edits
            </span>{" "}
            right from my phone.
          </p>
        </div>
      </div>
    </section>
  );
}
