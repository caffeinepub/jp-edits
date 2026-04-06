import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2, Mail, Phone, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

type FormState = {
  name: string;
  projectType: string;
  message: string;
};

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const { actor } = useActor();
  const [form, setForm] = useState<FormState>({
    name: "",
    projectType: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll(".contact-reveal");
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

  const validate = () => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.projectType)
      newErrors.projectType = "Please select a project type";
    if (!form.message.trim() || form.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (!actor) {
      toast.error("Not connected yet. Please try again.");
      return;
    }

    setSubmitting(true);
    try {
      await actor.submitContactForm(form.name, form.projectType, form.message);
      setSubmitted(true);
      toast.success("Message sent! I'll reply within 24 hours 🔥");
    } catch (err) {
      console.error(err);
      toast.error("Failed to send. Try emailing me directly!");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({ name: "", projectType: "", message: "" });
    setErrors({});
  };

  return (
    <section id="contact" ref={ref} className="py-24 relative">
      {/* bg glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 80%, oklch(0.55 0.22 260 / 0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-neon-cyan mb-3">
            Contact
          </p>
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl uppercase gradient-text mb-4">
            Let&apos;s Collaborate
          </h2>
          <div
            className="w-16 h-0.5 mx-auto"
            style={{ background: "linear-gradient(90deg, #22d3ee, #a855f7)" }}
          />
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* Left contact info */}
          <div className="md:col-span-2 space-y-6 contact-reveal opacity-0">
            <h3 className="font-orbitron font-bold text-lg text-foreground uppercase tracking-wide">
              Direct Connect
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Ready to bring your anime vision to life? Hit me up via the form,
              or reach out directly — I reply fast!
            </p>

            <div className="space-y-4">
              <a
                href="tel:6359606424"
                data-ocid="contact.link"
                className="flex items-center gap-4 glass-card rounded-xl p-4 group hover:neon-border-cyan transition-all duration-300"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #22d3ee, #3b82f6)",
                  }}
                >
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                    Phone
                  </p>
                  <p className="text-sm text-foreground font-medium group-hover:text-neon-cyan transition-colors">
                    6359606424
                  </p>
                </div>
              </a>

              <a
                href="mailto:jainishpanchasara@gmail.com"
                data-ocid="contact.link"
                className="flex items-center gap-4 glass-card rounded-xl p-4 group hover:neon-border-glow transition-all duration-300"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #a855f7, #7c3aed)",
                  }}
                >
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                    Email
                  </p>
                  <p className="text-sm text-foreground font-medium group-hover:text-neon-purple transition-colors break-all">
                    jainishpanchasara@gmail.com
                  </p>
                </div>
              </a>
            </div>

            <div className="glass-card rounded-xl p-4">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
                Response Time
              </p>
              <p className="text-sm text-foreground font-medium">
                ⚡ Usually within 12–24 hours
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Delivery starts after 50% advance payment
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3 contact-reveal opacity-0">
            <div
              data-ocid="contact.modal"
              className="glass-card neon-border rounded-2xl p-6 sm:p-8"
            >
              {submitted ? (
                <div
                  data-ocid="contact.success_state"
                  className="flex flex-col items-center justify-center text-center py-10 gap-4"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{
                      background: "linear-gradient(135deg, #22d3ee, #a855f7)",
                    }}
                  >
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-orbitron font-bold text-xl gradient-text">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-xs">
                    I&apos;ll get back to you within 24 hours. Let&apos;s create
                    something epic together! 🔥
                  </p>
                  <button
                    type="button"
                    data-ocid="contact.secondary_button"
                    onClick={handleReset}
                    className="mt-2 px-6 py-2.5 rounded-full border border-neon-purple/50 text-neon-purple text-sm font-exo font-semibold hover:bg-neon-purple/10 transition-all"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-orbitron font-bold text-base uppercase tracking-wider text-foreground mb-5">
                    Send a Message
                  </h3>

                  {/* Name + Project type row */}
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label
                        htmlFor="name"
                        className="text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block"
                      >
                        Your Name
                      </Label>
                      <Input
                        id="name"
                        data-ocid="contact.input"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        className="bg-input/50 border-border/60 focus:border-neon-purple/70 focus:ring-neon-purple/30 text-sm"
                      />
                      {errors.name && (
                        <p
                          data-ocid="contact.error_state"
                          className="text-xs text-destructive mt-1"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label
                        htmlFor="projectType"
                        className="text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block"
                      >
                        Project Type
                      </Label>
                      <Select
                        value={form.projectType}
                        onValueChange={(val) =>
                          setForm((p) => ({ ...p, projectType: val }))
                        }
                      >
                        <SelectTrigger
                          id="projectType"
                          data-ocid="contact.select"
                          className="bg-input/50 border-border/60 focus:border-neon-purple/70 text-sm"
                        >
                          <SelectValue placeholder="Select plan" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border">
                          <SelectItem value="Simple Edit">
                            Simple Edit — $5
                          </SelectItem>
                          <SelectItem value="Standard Edit">
                            Standard Edit — $10
                          </SelectItem>
                          <SelectItem value="Pro Edit">
                            Pro Edit — $15
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.projectType && (
                        <p
                          data-ocid="contact.error_state"
                          className="text-xs text-destructive mt-1"
                        >
                          {errors.projectType}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-5">
                    <Label
                      htmlFor="message"
                      className="text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block"
                    >
                      Your Message
                    </Label>
                    <Textarea
                      id="message"
                      data-ocid="contact.textarea"
                      placeholder="Tell me about your project, which anime, style, length, etc."
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      className="bg-input/50 border-border/60 focus:border-neon-purple/70 focus:ring-neon-purple/30 text-sm min-h-[120px] resize-none"
                      rows={5}
                    />
                    {errors.message && (
                      <p
                        data-ocid="contact.error_state"
                        className="text-xs text-destructive mt-1"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    disabled={submitting || !actor}
                    className="gradient-btn w-full text-white font-orbitron font-bold text-sm uppercase tracking-wider py-3 rounded-full border-0 h-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          data-ocid="contact.loading_state"
                          className="w-4 h-4 mr-2 animate-spin"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
