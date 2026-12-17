import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Zap, Droplets, Wind, AirVent, Paintbrush, Lightbulb, Cable, Home, Building2, Wrench,
  Phone, MessageCircle, Mail, MapPin, Clock, ArrowRight, CheckCircle2, ShieldCheck,
  Users, Award, Timer, ChevronUp, Menu, X, Sparkles, HeartHandshake, BadgeCheck, Quote,
  CalendarDays, Activity,
} from "lucide-react";

import logo from "@/assets/mws-logo.asset.json";
import hero from "@/assets/hero-mws.jpg";
import svcElectrical from "@/assets/svc-electrical.jpg";
import svcPlumbing from "@/assets/svc-plumbing.jpg";
import svcAc from "@/assets/svc-ac.jpg";
import svcPainting from "@/assets/svc-painting.jpg";
import svcCableTray from "@/assets/svc-cabletray.jpg";
import svcDucting from "@/assets/svc-ducting.jpg";
import svcHome from "@/assets/svc-home.jpg";
import svcOffice from "@/assets/svc-office.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MWS Technical Services Co. — Dubai Maintenance & Technical Solutions" },
      { name: "description", content: "Professional technical maintenance services in Dubai. Electrical, plumbing, AC, painting, home & office maintenance — 24/7 available, backed by licensed technicians." },
      { property: "og:title", content: "MWS Technical Services Co. — Dubai" },
      { property: "og:description", content: "Reliable, professional, affordable technical services across Dubai." },
    ],
  }),
  component: Index,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "why", label: "Why Us" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

const SERVICES = [
  { icon: Zap, title: "Electrical Works", img: svcElectrical, desc: "Wiring, panels, faults & full electrical installations executed by licensed electricians." },
  { icon: Droplets, title: "Plumbing Works", img: svcPlumbing, desc: "Leak repairs, fixtures, pipe networks and complete plumbing overhauls — done right the first time." },
  { icon: Wind, title: "AC Maintenance", img: svcAc, desc: "Servicing, gas refill, repairs and preventive care for split, central and ducted AC systems." },
  { icon: AirVent, title: "AC Ducting", img: svcDucting, desc: "Custom ducting design, fabrication and installation for residential and commercial spaces." },
  { icon: ShieldCheck, title: "DB Dressing", img: svcElectrical, desc: "Clean, code-compliant distribution-board dressing for safe, organized electrical systems." },
  { icon: Lightbulb, title: "Switches, Sockets & Lighting", img: svcHome, desc: "Smart switches, sockets and modern light fittings installed with a perfect finish." },
  { icon: Paintbrush, title: "Painting", img: svcPainting, desc: "Interior and exterior painting with premium finishes, color matching and surface prep." },
  { icon: Cable, title: "Cable Tray Fitting", img: svcCableTray, desc: "Engineered cable tray systems for industrial and commercial cable management." },
  { icon: Home, title: "Home Maintenance", img: svcHome, desc: "All-in-one villa and apartment maintenance — one team, one call, full peace of mind." },
  { icon: Building2, title: "Office Maintenance", img: svcOffice, desc: "Scheduled and on-demand maintenance contracts tailored for Dubai workplaces." },
  { icon: Wrench, title: "General Technical Services", img: svcElectrical, desc: "Whatever the technical challenge — our multi-skilled team handles it end-to-end." },
];

const PROJECTS = [
  { img: svcElectrical, tag: "Electrical", title: "Electrical systems", area: "Service showcase" },
  { img: svcPlumbing, tag: "Plumbing", title: "Plumbing maintenance", area: "Service showcase" },
  { img: svcAc, tag: "AC", title: "Air-conditioning maintenance", area: "Service showcase" },
  { img: svcPainting, tag: "Painting", title: "Painting & finishing", area: "Service showcase" },
  { img: svcCableTray, tag: "Electrical", title: "Cable-tray systems", area: "Service showcase" },
  { img: svcDucting, tag: "AC", title: "Air-conditioning ductwork", area: "Service showcase" },
  { img: svcOffice, tag: "Commercial", title: "Commercial maintenance", area: "Service showcase" },
  { img: svcHome, tag: "Residential", title: "Residential maintenance", area: "Service showcase" },
];

const TIMELINE = [
  {
    year: "2024",
    title: "Documented company journey begins",
    detail: "The timeline documented here starts in 2024; this is not a confirmed company founding date.",
    label: "Documented timeline",
  },
  {
    year: "2025",
    title: "2025 timeline entry",
    detail: "Sample placeholder — add a verified company milestone or project highlight.",
    label: "Sample content",
  },
  {
    year: "2026",
    title: "Current active year",
    detail: "Specific ongoing projects and recent company activities are awaiting verified details.",
    label: "Current year",
  },
];

const PROJECT_HIGHLIGHTS = [
  {
    year: "2024",
    title: "2024 project highlight",
    detail: "Sample placeholder — add a verified project scope, location, and update.",
  },
  {
    year: "2025",
    title: "2025 project highlight",
    detail: "Sample placeholder — add a verified project scope, location, and update.",
  },
  {
    year: "2026",
    title: "Ongoing work details pending",
    detail: "Sample placeholder — add a current project update once its details are confirmed.",
  },
];

const REVIEW_YEARS = ["2024", "2025", "2026"];

const FILTERS = ["All", "Electrical", "Plumbing", "AC", "Painting", "Commercial", "Residential"];

const WHY = [
  { icon: Users, title: "Experienced Team", desc: "Skilled, multi-disciplinary technicians." },
  { icon: Clock, title: "24/7 Support", desc: "Round-the-clock emergency response." },
  { icon: BadgeCheck, title: "Quality Guaranteed", desc: "Workmanship warranty on every job." },
  { icon: Sparkles, title: "Affordable Pricing", desc: "Transparent, competitive quotes." },
  { icon: Timer, title: "On-Time Delivery", desc: "We respect your schedule." },
  { icon: Wrench, title: "Professional Equipment", desc: "Modern tools, safe practices." },
  { icon: ShieldCheck, title: "Licensed Professionals", desc: "Fully licensed in Dubai." },
  { icon: HeartHandshake, title: "Fast Response", desc: "Same-day call-outs across Dubai." },
];

const STATS = [
  { value: 1200, suffix: "+", label: "Projects Completed" },
  { value: 850, suffix: "+", label: "Happy Clients" },
  { value: 3, suffix: "", label: "Years Shown in Timeline" },
  { value: 45, suffix: "+", label: "Professional Staff" },
  { value: 9, suffix: "", label: "Service Locations" },
];

const PROCESS = [
  { icon: Phone, title: "Contact Us", desc: "Tell us what you need — call, WhatsApp or web form." },
  { icon: MapPin, title: "Site Inspection", desc: "We visit, assess, and understand the scope." },
  { icon: Mail, title: "Quotation", desc: "Transparent fixed-price quote within 24 hours." },
  { icon: CheckCircle2, title: "Work Completion", desc: "Clean execution, tested handover, warranty." },
];

function useCounter(target: number, start: boolean, duration = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return n;
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ opacity: shown ? 1 : 0, transform: shown ? "translateY(0)" : "translateY(24px)", transition: `opacity 700ms ${delay}ms, transform 700ms cubic-bezier(0.22,1,0.36,1) ${delay}ms` }}>
      {children}
    </div>
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = statsRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStatsVisible(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.tag === filter);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
        <div className={`mx-auto max-w-7xl px-4 md:px-6 transition-all duration-300 ${scrolled ? "glass rounded-2xl shadow-soft" : ""}`}>
          <div className="flex items-center justify-between gap-4 py-2">
            <button onClick={() => scrollTo("home")} className="flex items-center gap-3 min-w-0">
              <img src={logo.url} alt="MWS Technical Services Co. logo" width={48} height={48} className="h-11 w-11 shrink-0 rounded-xl object-cover" />
              <div className="hidden sm:block leading-tight min-w-0">
                <div className="font-display font-extrabold text-base text-ink truncate">MWS</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground truncate">Technical Services Co.</div>
              </div>
            </button>
            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map(n => (
                <button key={n.id} onClick={() => scrollTo(n.id)} className="relative px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors after:absolute after:left-3 after:right-3 after:bottom-1 after:h-px after:scale-x-0 after:origin-left after:bg-primary after:transition-transform hover:after:scale-x-100">
                  {n.label}
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href="tel:+971507402053" className="hidden md:inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 text-sm font-semibold text-foreground hover:bg-secondary transition-colors">
                <Phone className="h-4 w-4 text-primary" /> Call Now
              </a>
              <button onClick={() => setQuoteOpen(true)} className="hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-elegant transition-all" style={{ background: "var(--gradient-primary)" }}>
                Request Quote <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => setOpen(v => !v)} className="lg:hidden rounded-full p-2 text-foreground hover:bg-secondary" aria-label="Menu">
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
          {open && (
            <div className="lg:hidden border-t border-border/60 py-3 animate-fade-in">
              <div className="flex flex-col">
                {NAV.map(n => (
                  <button key={n.id} onClick={() => scrollTo(n.id)} className="text-left px-2 py-3 text-sm font-medium hover:text-primary">{n.label}</button>
                ))}
                <div className="flex gap-2 pt-2">
                  <a href="tel:+971507402053" className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold"><Phone className="h-4 w-4 text-primary" /> Call</a>
                  <button onClick={() => { setQuoteOpen(true); setOpen(false); }} className="flex-1 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>Quote</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
        <img src={hero} alt="MWS technical team in Dubai" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(120deg, color-mix(in oklab, var(--primary) 78%, black) 0%, color-mix(in oklab, var(--primary-glow) 35%, black) 100%)", opacity: 0.82 }} />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_30%,rgba(255,255,255,0.18),transparent_70%)]" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6 py-32 md:py-40 w-full">
          <div className="max-w-3xl text-white animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full glass-dark px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-pulse-ring" /> Trusted across Dubai
            </div>
            <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl md:text-7xl leading-[1.05] tracking-tight">
              MWS Technical Services Co.
            </h1>
            <p className="mt-5 text-xl md:text-2xl font-medium text-white/90 max-w-2xl">
              Professional technical & maintenance solutions, delivered with precision.
            </p>
            <p className="mt-4 text-white/75 tracking-wider text-sm uppercase">Reliable · Professional · Affordable</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => setQuoteOpen(true)} className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-elegant hover:shadow-glow transition-all">
                Request a Free Quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a href="tel:+971507402053" className="inline-flex items-center gap-2 rounded-full glass-dark px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </div>
          <button onClick={() => scrollTo("services")} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white text-xs uppercase tracking-[0.25em] flex flex-col items-center gap-2" aria-label="Scroll">
            Scroll
            <span className="block h-10 w-px bg-white/40 animate-pulse" />
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-pad bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-6 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal>
            <div className="relative">
              <img src={svcOffice} alt="MWS at work" width={1024} height={768} loading="lazy" className="rounded-3xl shadow-elegant w-full object-cover aspect-[4/3]" />
              <div className="absolute -bottom-8 -right-4 md:-right-8 glass rounded-2xl p-5 shadow-elegant hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl p-3" style={{ background: "var(--gradient-primary)" }}>
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl text-ink">2024</div>
                    <div className="text-xs text-muted-foreground">Documented timeline begins</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">About MWS</span>
              <h2 className="mt-3 font-display font-extrabold text-3xl md:text-5xl text-ink leading-tight">
                A Dubai team built on <span className="text-gradient">craft, trust & response time</span>.
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed text-lg">
                MWS Technical Services Co. is a full-service technical and maintenance company serving residences, offices and commercial properties across Dubai. From a single light fitting to full villa maintenance contracts, our licensed technicians deliver work you can be proud of — on time, on budget, and to the highest professional standard.
              </p>
              <ul className="mt-7 grid sm:grid-cols-2 gap-3">
                {["Experienced technicians", "High-quality workmanship", "Fast response", "Affordable pricing", "Customer satisfaction", "24/7 emergency support"].map(t => (
                  <li key={t} className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => scrollTo("services")} className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                  Explore Services <ArrowRight className="h-4 w-4" />
                </button>
                <button onClick={() => scrollTo("contact")} className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-secondary">
                  Contact Team
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMPANY TIMELINE */}
      <section id="history" className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Company Timeline</span>
            <h2 className="mt-3 font-display font-extrabold text-3xl md:text-5xl text-ink">Our journey, documented year by year.</h2>
            <p className="mt-4 text-muted-foreground">2024 marks the beginning of the timeline shown here, not a confirmed company founding date. Unverified milestones are clearly marked.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TIMELINE.map((item) => (
              <article key={item.year} className="rounded-3xl border border-border bg-card p-6 shadow-soft hover-lift">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-3xl font-extrabold text-primary">{item.year}</span>
                  <CalendarDays className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                </div>
                <div className="mt-5 inline-flex rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary-foreground">{item.label}</div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CURRENT ACTIVITY */}
      <section id="current-activity" className="section-pad bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" /> Current Activity · 2026
            </span>
            <h2 className="mt-4 font-display font-extrabold text-3xl md:text-5xl text-ink">Work in progress, shared accurately.</h2>
            <p className="mt-4 text-muted-foreground">2026 is the current active year. We’re holding project and activity details here until verified information is available.</p>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            <article className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-2xl text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                <Activity className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink">Ongoing work</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Verified project information is pending. Add current project details here once confirmed.</p>
              <span className="mt-5 inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">Details awaiting verification</span>
            </article>
            <article className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-2xl text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                <CalendarDays className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink">Recent company activities</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Recent updates are not listed until their details and dates are confirmed.</p>
              <span className="mt-5 inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">Verified update pending</span>
            </article>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-pad" style={{ background: "var(--gradient-soft)" }}>
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Our Services</span>
            <h2 className="mt-3 font-display font-extrabold text-3xl md:text-5xl text-ink">Everything your property needs — under one roof.</h2>
            <p className="mt-4 text-muted-foreground">A complete suite of technical and maintenance services for homes, offices and commercial spaces across Dubai.</p>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 80}>
                <article className="group hover-lift relative overflow-hidden rounded-3xl bg-card border border-border shadow-soft h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={s.img} alt={s.title} loading="lazy" width={1024} height={640} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    <div className="absolute top-4 left-4 rounded-xl p-2.5 glass">
                      <s.icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display font-bold text-xl text-ink">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
                    <button onClick={() => setQuoteOpen(true)} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group/btn">
                      Read More <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} className="relative py-20 overflow-hidden text-white" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 bg-[radial-gradient(40%_50%_at_80%_20%,rgba(255,255,255,0.15),transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6 grid grid-cols-2 md:grid-cols-5 gap-8">
          {STATS.map((s) => {
            const n = useCounter(s.value, statsVisible);
            return (
              <div key={s.label} className="text-center">
                <div className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{n}{s.suffix}</div>
                <div className="mt-2 text-xs md:text-sm uppercase tracking-[0.15em] text-white/80">{s.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section-pad bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Our Projects</span>
            <h2 className="mt-3 font-display font-extrabold text-3xl md:text-5xl text-ink">A selection of recent work.</h2>
            <p className="mt-4 text-muted-foreground">Explore our existing service imagery. Project-specific dates and details are listed separately only when confirmed.</p>
          </Reveal>
          <div className="mt-10">
            <div className="mb-5 text-center">
              <h3 className="font-display text-xl font-bold text-ink">Dated project highlights</h3>
              <p className="mt-2 text-sm text-muted-foreground">Sample placeholders below; replace with verified project information before presenting them as company history.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {PROJECT_HIGHLIGHTS.map((highlight) => (
                <article key={highlight.year} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-2xl font-extrabold text-primary">{highlight.year}</span>
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-secondary-foreground">Sample</span>
                  </div>
                  <h4 className="mt-4 font-display font-bold text-ink">{highlight.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{highlight.detail}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${filter === f ? "text-primary-foreground shadow-soft" : "border border-border text-foreground hover:bg-secondary"}`} style={filter === f ? { background: "var(--gradient-primary)" } : undefined}>
                {f}
              </button>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
            {filtered.map((p, i) => (
              <button key={p.title + i} onClick={() => setLightbox(p.img)} className={`group relative overflow-hidden rounded-2xl shadow-soft hover-lift ${i % 5 === 0 ? "row-span-2" : ""}`}>
                <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-left text-white">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-white/80">{p.tag} · {p.area}</div>
                  <div className="mt-1 font-display font-bold text-sm md:text-base">{p.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Why Choose MWS</span>
            <h2 className="mt-3 font-display font-extrabold text-3xl md:text-5xl text-ink">Eight reasons clients stay with us.</h2>
          </Reveal>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={(i % 4) * 80}>
                <div className="group h-full rounded-2xl bg-card border border-border p-6 hover-lift">
                  <div className="inline-flex rounded-xl p-3 text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                    <w.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display font-bold text-lg text-ink">{w.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">How We Work</span>
            <h2 className="mt-3 font-display font-extrabold text-3xl md:text-5xl text-ink">Four steps to a job well done.</h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-4 gap-6 relative">
            <div className="hidden md:block absolute left-[12%] right-[12%] top-9 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            {PROCESS.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <div className="relative text-center">
                  <div className="mx-auto relative grid place-items-center h-20 w-20 rounded-2xl text-primary-foreground shadow-elegant" style={{ background: "var(--gradient-primary)" }}>
                    <p.icon className="h-7 w-7" />
                    <span className="absolute -top-2 -right-2 grid place-items-center h-7 w-7 rounded-full bg-white text-primary text-xs font-bold border border-border">{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display font-bold text-lg text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Customer Reviews</span>
            <h2 className="mt-3 font-display font-extrabold text-3xl md:text-5xl text-ink">Verified feedback belongs here.</h2>
            <p className="mt-4 text-muted-foreground">These are sample placeholders, not real testimonials. Customer identities, quotes, and dates await verification.</p>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {REVIEW_YEARS.map((year, i) => (
              <Reveal key={year} delay={i * 100}>
                <figure className="h-full rounded-3xl bg-card border border-border p-7 shadow-soft relative hover-lift">
                  <Quote className="absolute top-5 right-5 h-8 w-8 text-primary/15" />
                  <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary-foreground">Sample content</span>
                  <blockquote className="mt-5 text-foreground/90 leading-relaxed">A verified customer quote will appear here. This placeholder is not a real review.</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-secondary text-primary" aria-hidden="true">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-ink">Customer identity pending verification</div>
                      <div className="mt-1 text-xs text-muted-foreground">Sample date: {year} · verify before publishing</div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_0%,rgba(255,255,255,0.18),transparent_70%)]" />
        <div className="relative mx-auto max-w-5xl px-4 md:px-6 text-center text-white">
          <Reveal>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight">Need technical maintenance?</h2>
            <p className="mt-4 text-lg md:text-2xl text-white/90">Let's make your property better.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button onClick={() => setQuoteOpen(true)} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary shadow-elegant hover:shadow-glow transition-all">
                Request a Free Quote <ArrowRight className="h-4 w-4" />
              </button>
              <a href="tel:+971507402053" className="inline-flex items-center gap-2 rounded-full glass-dark px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/15">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-pad bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-6 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Contact</span>
              <h2 className="mt-3 font-display font-extrabold text-3xl md:text-4xl text-ink">Talk to our team.</h2>
              <p className="mt-3 text-muted-foreground">We're available 24/7 for any technical service or emergency across Dubai. Reach us by phone, WhatsApp or email anytime.</p>
            </Reveal>
            <Reveal delay={100}>
              <ul className="space-y-4">
                {[
                  { icon: Phone, label: "Phone", value: "+971 50 740 2053", href: "tel:+971507402053" },
                  { icon: MessageCircle, label: "WhatsApp", value: "+971 50 494 5901", href: "https://wa.me/971504945901" },
                  { icon: Mail, label: "Email", value: "mwstechnicalservicesco@gmail.com", href: "mailto:mwstechnicalservicesco@gmail.com" },
                  { icon: MapPin, label: "Location", value: "Dubai, United Arab Emirates" },
                  { icon: Clock, label: "Business Hours", value: "24/7 Available · Service around the clock" },
                ].map(i => (
                  <li key={i.label} className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover-lift">
                    <div className="rounded-xl p-2.5 text-primary-foreground shrink-0" style={{ background: "var(--gradient-primary)" }}>
                      <i.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{i.label}</div>
                      {i.href ? <a href={i.href} className="font-semibold text-ink hover:text-primary truncate block">{i.value}</a> : <div className="font-semibold text-ink">{i.value}</div>}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:col-span-3">
            <form onSubmit={(e) => { e.preventDefault(); alert("Thank you — we'll be in touch shortly."); (e.target as HTMLFormElement).reset(); }} className="rounded-3xl bg-card border border-border p-6 md:p-8 shadow-soft">
              <h3 className="font-display font-bold text-xl text-ink">Request a quote</h3>
              <p className="text-sm text-muted-foreground mt-1">Tell us about your project — we'll come back with a fixed price.</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
                <Field label="Email" name="email" type="email" required />
                <SelectField label="Service Required" name="service" options={["Electrical", "Plumbing", "AC Maintenance", "AC Ducting", "Painting", "Cable Tray", "Home Maintenance", "Office Maintenance", "Other"]} />
              </div>
              <div className="mt-4">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</label>
                <textarea name="message" rows={5} required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Describe the work you need…" />
              </div>
              <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-elegant transition-all" style={{ background: "var(--gradient-primary)" }}>
                Send Request <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <div className="mt-6 rounded-3xl overflow-hidden border border-border shadow-soft aspect-[16/7]">
              <iframe title="MWS location" src="https://www.google.com/maps?q=Dubai&output=embed" className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink text-white/80">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src={logo.url} alt="MWS" width={48} height={48} className="h-12 w-12 rounded-xl bg-white p-1" />
              <div>
                <div className="font-display font-extrabold text-white">MWS Technical Services Co.</div>
                <div className="text-xs uppercase tracking-[0.2em] text-white/60">Dubai · UAE</div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
              Premium technical and maintenance services for homes, offices and commercial properties across Dubai. Licensed, insured and on call 24/7.
            </p>
            <div className="mt-5 flex gap-2">
              {["FB", "IG", "IN", "X"].map(s => (
                <a key={s} href="#" aria-label={s} className="grid place-items-center h-9 w-9 rounded-full border border-white/15 text-xs font-semibold hover:bg-white/10 transition-colors">{s}</a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-white">Quick Links</div>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV.map(n => <li key={n.id}><button onClick={() => scrollTo(n.id)} className="hover:text-white">{n.label}</button></li>)}
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-white">Services</div>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICES.slice(0, 6).map(s => <li key={s.title}><button onClick={() => scrollTo("services")} className="hover:text-white">{s.title}</button></li>)}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-4 md:px-6 py-5 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-white/60">
            <div>© {new Date().getFullYear()} MWS Technical Services Co. All rights reserved.</div>
            <div className="flex gap-5"><a href="#" className="hover:text-white">Privacy Policy</a><a href="#" className="hover:text-white">Terms & Conditions</a></div>
          </div>
        </div>
      </footer>

      {/* FLOATING BUTTONS */}
      <a href="https://wa.me/971504945901" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-40 grid place-items-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-elegant hover:scale-110 transition-transform animate-pulse-ring">
        <MessageCircle className="h-6 w-6" />
      </a>
      <a href="tel:+971507402053" aria-label="Call" className="fixed bottom-5 left-5 z-40 grid place-items-center h-14 w-14 rounded-full text-white shadow-elegant hover:scale-110 transition-transform" style={{ background: "var(--gradient-primary)" }}>
        <Phone className="h-6 w-6" />
      </a>
      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="fixed bottom-24 right-5 z-40 grid place-items-center h-11 w-11 rounded-full bg-card border border-border shadow-soft hover:bg-secondary animate-fade-in">
          <ChevronUp className="h-5 w-5 text-primary" />
        </button>
      )}

      {/* LIGHTBOX */}
      {lightbox && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-4 animate-fade-in" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Project" className="max-h-[88vh] max-w-[92vw] rounded-2xl shadow-elegant animate-scale-in" />
          <button aria-label="Close" className="absolute top-5 right-5 grid place-items-center h-10 w-10 rounded-full bg-white/10 text-white hover:bg-white/20"><X className="h-5 w-5" /></button>
        </div>
      )}

      {/* QUOTE MODAL */}
      {quoteOpen && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4 animate-fade-in" onClick={() => setQuoteOpen(false)}>
          <div className="w-full max-w-lg rounded-3xl bg-card p-6 md:p-8 shadow-elegant animate-scale-in" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display font-extrabold text-2xl text-ink">Request a Free Quote</h3>
                <p className="text-sm text-muted-foreground mt-1">We'll get back to you within the hour.</p>
              </div>
              <button onClick={() => setQuoteOpen(false)} aria-label="Close" className="grid place-items-center h-9 w-9 rounded-full hover:bg-secondary"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); alert("Thank you — we'll be in touch shortly."); setQuoteOpen(false); }} className="mt-5 space-y-4">
              <Field label="Full Name" name="qname" required />
              <Field label="Phone" name="qphone" type="tel" required />
              <SelectField label="Service Required" name="qservice" options={["Electrical", "Plumbing", "AC Maintenance", "Painting", "Other"]} />
              <textarea rows={3} placeholder="Brief description…" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>Send Request <ArrowRight className="h-4 w-4" /></button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input name={name} type={type} required={required} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
    </div>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <select name={name} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}
