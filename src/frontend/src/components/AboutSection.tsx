import { Heart, Sparkles, Star, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const traits = [
  {
    icon: Zap,
    label: "Fast Delivery",
    desc: "Most edits delivered within 24-48 hours",
  },
  {
    icon: Star,
    label: "Pro Quality",
    desc: "Cinema-grade effects despite being 13",
  },
  {
    icon: Heart,
    label: "Passion First",
    desc: "Every edit made with love for anime",
  },
  {
    icon: Sparkles,
    label: "Creative Vision",
    desc: "Unique storytelling through motion",
  },
];

const skills = [
  { name: "CapCut Editing", level: 90, color: "#22d3ee" },
  { name: "Alight Motion", level: 85, color: "#a855f7" },
  { name: "Color Grading", level: 80, color: "#22d3ee" },
  { name: "Transitions & Effects", level: 92, color: "#a855f7" },
  { name: "AMV Sync / Beat Matching", level: 88, color: "#22d3ee" },
  { name: "Visual Storytelling", level: 85, color: "#a855f7" },
  { name: "Typography & Text Animation", level: 78, color: "#22d3ee" },
  { name: "Motion Graphics", level: 75, color: "#a855f7" },
];

function SkillBar({
  name,
  level,
  color,
  animate,
  delay,
}: {
  name: string;
  level: number;
  color: string;
  animate: boolean;
  delay: number;
}) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => {
        setWidth(level);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [animate, level, delay]);

  return (
    <div className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="font-orbitron text-xs font-semibold tracking-wider text-foreground uppercase">
          {name}
        </span>
        <span
          className="font-orbitron text-xs font-black tabular-nums"
          style={{ color }}
        >
          {level}%
        </span>
      </div>
      <div
        className="relative h-2 rounded-full overflow-hidden"
        style={{ background: "oklch(0.2 0.03 270)" }}
      >
        {/* Track glow base */}
        <div
          className="absolute inset-0 rounded-full opacity-20"
          style={{ background: color }}
        />
        {/* Animated fill bar */}
        <div
          className="relative h-full rounded-full"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}99, ${color})`,
            boxShadow: `0 0 8px ${color}99, 0 0 16px ${color}55`,
            transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* Animated shine sweep */}
          <span
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
              backgroundSize: "200% 100%",
              animation: animate ? "shine 2s ease-in-out infinite" : "none",
              animationDelay: `${delay}ms`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const [skillsVisible, setSkillsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll(".reveal");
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

  useEffect(() => {
    const skillsObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setSkillsVisible(true);
            skillsObserver.disconnect();
          }
        }
      },
      { threshold: 0.15 },
    );
    if (skillsRef.current) skillsObserver.observe(skillsRef.current);
    return () => skillsObserver.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.62 0.26 295 / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="reveal opacity-0 text-xs font-semibold tracking-[0.3em] uppercase text-neon-purple mb-3">
            The Editor
          </p>
          <h2 className="reveal opacity-0 font-orbitron font-black text-3xl sm:text-4xl uppercase gradient-text mb-4">
            Meet Jainish
          </h2>
          <div
            className="reveal opacity-0 w-16 h-0.5 mx-auto mb-6"
            style={{ background: "linear-gradient(90deg, #22d3ee, #a855f7)" }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <div className="space-y-5">
            <p className="reveal opacity-0 text-muted-foreground text-base leading-relaxed">
              Hey! I&apos;m{" "}
              <span className="text-foreground font-semibold">
                Jainish Panchasara
              </span>
              , a{" "}
              <span className="text-neon-purple font-semibold">
                13-year-old anime editor
              </span>{" "}
              from India. I&apos;ve been obsessed with anime since I was a
              little kid, and one day I picked up a video editor and never
              looked back.
            </p>
            <p className="reveal opacity-0 text-muted-foreground text-base leading-relaxed">
              I specialize in{" "}
              <span className="text-neon-cyan font-medium">AMVs</span>,{" "}
              <span className="text-neon-cyan font-medium">
                battle montages
              </span>
              , and{" "}
              <span className="text-neon-cyan font-medium">
                character spotlights
              </span>
              . My edits are crafted with cinematic precision — every cut, every
              transition, every beat drop is intentional.
            </p>
            <p className="reveal opacity-0 text-muted-foreground text-base leading-relaxed">
              My biggest inspirations come from the titans of anime —{" "}
              <span className="text-foreground font-medium">Naruto</span>,{" "}
              <span className="text-foreground font-medium">Dragon Ball</span>,
              and{" "}
              <span className="text-foreground font-medium">
                Attack on Titan
              </span>
              . These series shaped how I see storytelling, pacing, and raw
              emotional impact — and I bring that same energy into every project
              I take on.
            </p>
            <p className="reveal opacity-0 text-muted-foreground text-base leading-relaxed">
              I approach every edit with dedication — studying the music,
              feeling the scene, and placing each frame where it belongs. I
              don&apos;t just cut videos. I craft experiences. Whether you need
              something simple or a full cinematic production, I pour my heart
              into every single frame.
            </p>

            {/* Contact quick-links */}
            <div className="reveal opacity-0 flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="tel:6359606424"
                data-ocid="about.link"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="w-8 h-8 rounded-full neon-border flex items-center justify-center text-neon-purple">
                  📞
                </span>
                6359606424
              </a>
              <a
                href="mailto:jainishpanchasara@gmail.com"
                data-ocid="about.link"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="w-8 h-8 rounded-full neon-border flex items-center justify-center text-neon-purple">
                  ✉️
                </span>
                jainishpanchasara@gmail.com
              </a>
            </div>
          </div>

          {/* Traits grid */}
          <div className="grid grid-cols-2 gap-4">
            {traits.map(({ icon: Icon, label, desc }, i) => (
              <div
                key={label}
                className="reveal opacity-0 glass-card rounded-xl p-5 group hover:neon-border-glow transition-all duration-300"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 gradient-btn">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-orbitron font-bold text-sm text-foreground mb-1">
                  {label}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Skills Section ─── */}
        <div ref={skillsRef} className="mt-20">
          {/* Skills header */}
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-neon-cyan mb-3">
              Expertise
            </p>
            <h3 className="font-orbitron font-black text-2xl sm:text-3xl uppercase gradient-text mb-4">
              Skill Levels
            </h3>
            <div
              className="w-16 h-0.5 mx-auto"
              style={{
                background: "linear-gradient(90deg, #a855f7, #22d3ee)",
              }}
            />
            <p className="mt-4 text-sm text-muted-foreground max-w-lg mx-auto">
              Years of daily practice across mobile and desktop editing tools,
              refined through hundreds of anime projects.
            </p>
          </div>

          {/* Skills grid */}
          <div
            className="glass-card rounded-2xl p-8 neon-border"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.14 0.04 270 / 0.8), oklch(0.12 0.06 295 / 0.6))",
            }}
          >
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
              {skills.map(({ name, level, color }, i) => (
                <SkillBar
                  key={name}
                  name={name}
                  level={level}
                  color={color}
                  animate={skillsVisible}
                  delay={i * 120}
                />
              ))}
            </div>

            {/* Legend */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-6 justify-center">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    background: "#22d3ee",
                    boxShadow: "0 0 6px #22d3ee",
                  }}
                />
                <span className="text-xs text-muted-foreground font-orbitron tracking-widest uppercase">
                  CapCut / Color / Sync / Typography
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    background: "#a855f7",
                    boxShadow: "0 0 6px #a855f7",
                  }}
                />
                <span className="text-xs text-muted-foreground font-orbitron tracking-widest uppercase">
                  Alight Motion / Effects / Story / Motion
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shine animation keyframe (injected via style tag) */}
      <style>{`
        @keyframes shine {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </section>
  );
}
