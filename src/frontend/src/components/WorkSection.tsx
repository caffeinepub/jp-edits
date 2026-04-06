import { Play } from "lucide-react";
import { useEffect, useRef } from "react";

const works = [
  {
    title: "Epic Battle Montage",
    subtitle: "Naruto × Bleach × DBZ",
    thumbnail: "/assets/generated/portfolio-battle.dim_640x360.jpg",
    duration: "2:34",
    tag: "BATTLE",
    gradient: "from-purple-900/80 to-blue-900/80",
  },
  {
    title: "Emotional AMV",
    subtitle: "Your Name tribute",
    thumbnail: "/assets/generated/portfolio-emotional.dim_640x360.jpg",
    duration: "3:12",
    tag: "AMV",
    gradient: "from-pink-900/80 to-purple-900/80",
  },
  {
    title: "Character Spotlight",
    subtitle: "Demon Slayer - Tanjiro",
    thumbnail: "/assets/generated/portfolio-character.dim_640x360.jpg",
    duration: "1:58",
    tag: "SPOTLIGHT",
    gradient: "from-blue-900/80 to-indigo-900/80",
  },
  {
    title: "Power-Up Sequence",
    subtitle: "Dragon Ball Super",
    thumbnail: "/assets/generated/portfolio-powerup.dim_640x360.jpg",
    duration: "1:45",
    tag: "POWER",
    gradient: "from-orange-900/80 to-red-900/80",
  },
  {
    title: "Speed Edit",
    subtitle: "My Hero Academia",
    thumbnail: "/assets/generated/portfolio-speed.dim_640x360.jpg",
    duration: "0:58",
    tag: "SPEED",
    gradient: "from-cyan-900/80 to-blue-900/80",
  },
  {
    title: "Epic Crossover",
    subtitle: "Multi-anime collab",
    thumbnail: "/assets/generated/portfolio-crossover.dim_640x360.jpg",
    duration: "4:10",
    tag: "COLLAB",
    gradient: "from-violet-900/80 to-purple-900/80",
  },
];

export default function WorkSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".card-reveal");
            let i = 0;
            for (const el of cards) {
              (el as HTMLElement).style.animationDelay = `${i * 0.1}s`;
              el.classList.add("animate-slide-up");
              i++;
            }
          }
        }
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" ref={ref} className="py-24 relative">
      {/* bg glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 20% 50%, oklch(0.58 0.22 260 / 0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-neon-cyan mb-3">
            Portfolio
          </p>
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl uppercase gradient-text mb-4">
            Recent Masterpieces
          </h2>
          <div
            className="w-16 h-0.5 mx-auto"
            style={{ background: "linear-gradient(90deg, #22d3ee, #a855f7)" }}
          />
        </div>

        {/* Grid */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="work.list"
        >
          {works.map((work, i) => (
            <div
              key={work.title}
              data-ocid={`work.item.${i + 1}`}
              className="card-reveal opacity-0 group glass-card rounded-xl overflow-hidden cursor-pointer hover:scale-[1.03] transition-all duration-300 hover:neon-border-glow"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={work.thumbnail}
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${work.gradient} opacity-60 group-hover:opacity-40 transition-opacity duration-300`}
                />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
                    style={{
                      background: "linear-gradient(135deg, #3b82f6, #a855f7)",
                    }}
                  >
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  </div>
                </div>

                {/* Duration */}
                <span className="absolute bottom-2 right-2 text-xs font-mono bg-black/60 text-white px-2 py-0.5 rounded">
                  {work.duration}
                </span>

                {/* Tag */}
                <span
                  className="absolute top-2 left-2 text-[10px] font-orbitron font-bold tracking-widest px-2.5 py-1 rounded-full"
                  style={{
                    background: "oklch(0.14 0.045 285 / 0.85)",
                    color: "oklch(0.82 0.19 200)",
                  }}
                >
                  {work.tag}
                </span>
              </div>

              {/* Caption */}
              <div className="p-4">
                <h3 className="font-orbitron font-bold text-sm text-foreground group-hover:text-neon-purple transition-colors">
                  {work.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {work.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
