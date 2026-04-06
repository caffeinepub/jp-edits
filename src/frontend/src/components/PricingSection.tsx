import { Badge } from "@/components/ui/badge";
import { Check, Crown, Star, Zap } from "lucide-react";
import { useEffect, useRef } from "react";

const plans = [
  {
    icon: Zap,
    name: "Simple Edit",
    price: 5,
    description: "Perfect for quick clips",
    features: [
      "Basic cuts & transitions",
      "BGM sync",
      "30–60 sec output",
      "1 revision",
      "Delivery in 24 hrs",
    ],
    gradient: "from-blue-600 to-purple-600",
    glowColor: "#3b82f6",
    badge: null,
    popular: false,
  },
  {
    icon: Star,
    name: "Standard Edit",
    price: 10,
    description: "Best value for quality",
    features: [
      "Advanced transitions & effects",
      "Custom BGM selection",
      "1–2 min output",
      "2 revisions",
      "Delivery in 36 hrs",
    ],
    gradient: "from-purple-600 to-pink-600",
    glowColor: "#a855f7",
    badge: "Most Popular",
    popular: true,
  },
  {
    icon: Crown,
    name: "Pro Edit",
    price: 15,
    description: "Cinema-grade production",
    features: [
      "Cinematic 3D text & effects",
      "Multi-scene storytelling",
      "2–3 min output",
      "Unlimited revisions",
      "Priority delivery",
    ],
    gradient: "from-cyan-500 to-blue-600",
    glowColor: "#22d3ee",
    badge: null,
    popular: false,
  },
];

export default function PricingSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".price-reveal");
            let i = 0;
            for (const el of cards) {
              (el as HTMLElement).style.animationDelay = `${i * 0.15}s`;
              el.classList.add("animate-slide-up");
              i++;
            }
          }
        }
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleOrder = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleContactLink = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" ref={ref} className="py-24 relative">
      {/* Bg glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 80% 50%, oklch(0.62 0.26 295 / 0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-neon-purple mb-3">
            Pricing
          </p>
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl uppercase gradient-text mb-4">
            Choose Your Edit Level
          </h2>
          <div
            className="w-16 h-0.5 mx-auto"
            style={{ background: "linear-gradient(90deg, #22d3ee, #a855f7)" }}
          />
          <p className="mt-4 text-muted-foreground text-sm max-w-md mx-auto">
            All plans include direct communication, preview before final
            delivery, and full HD export.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6" data-ocid="pricing.list">
          {plans.map((plan, idx) => (
            <div
              key={plan.name}
              data-ocid={`pricing.item.${idx + 1}`}
              className={`price-reveal opacity-0 relative glass-card rounded-2xl p-6 flex flex-col transition-all duration-300 hover:scale-[1.03] ${
                plan.popular ? "neon-border-glow" : "hover:neon-border"
              }`}
            >
              {/* Popular badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="gradient-btn text-white text-[10px] font-orbitron tracking-wider border-0 px-3 py-1">
                    ★ {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${plan.gradient}`}
              >
                <plan.icon className="w-6 h-6 text-white" />
              </div>

              {/* Plan name */}
              <h3 className="font-orbitron font-bold text-sm uppercase tracking-wider text-foreground mb-1">
                {plan.name}
              </h3>
              <p className="text-xs text-muted-foreground mb-4">
                {plan.description}
              </p>

              {/* Price */}
              <div className="flex items-end gap-1 mb-5">
                <span
                  className="font-orbitron font-black text-4xl"
                  style={{ color: plan.glowColor }}
                >
                  ${plan.price}
                </span>
                <span className="text-muted-foreground text-sm mb-1">
                  /edit
                </span>
              </div>

              {/* Features */}
              <ul className="flex-1 space-y-2.5 mb-6">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <Check
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: plan.glowColor }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Order button */}
              <button
                type="button"
                data-ocid={`pricing.item.${idx + 1}.button`}
                onClick={handleOrder}
                className={`w-full py-3 rounded-full text-white font-orbitron font-bold text-sm tracking-wider transition-all bg-gradient-to-r ${plan.gradient} hover:opacity-90 hover:shadow-lg`}
              >
                Order Now
              </button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-xs text-muted-foreground mt-8">
          💬 Have a custom request?{" "}
          <button
            type="button"
            className="text-neon-purple hover:underline bg-transparent border-0 cursor-pointer"
            onClick={handleContactLink}
          >
            Contact me directly
          </button>
        </p>
      </div>
    </section>
  );
}
