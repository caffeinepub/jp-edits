import { Heart, Sparkles, Star, Zap } from "lucide-react";
import { useEffect, useRef } from "react";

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

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);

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
              I believe age is just a number. The quality of my edits speaks
              louder than words. Whether you need something simple or a full
              cinematic production — I&apos;ve got you.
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
      </div>
    </section>
  );
}
