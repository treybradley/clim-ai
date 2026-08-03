import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  CloudRain,
  Database,
  Factory,
  Globe2,
  Layers3,
  Leaf,
  Menu,
  MessageSquare,
  Network,
  Play,
  RadioTower,
  Shield,
  Sparkles,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ClimateChart } from "@/components/ClimateChart";
import { ClimateFeedPanel } from "@/components/ClimateFeedPanel";
import { ClimateSignalBoard } from "@/components/ClimateSignalBoard";
import { GlassPanel } from "@/components/GlassPanel";
import { Parallax, Reveal, Stagger, StaggerItem } from "@/components/ScrollMotion";
import { SelectMenu } from "@/components/SelectMenu";
import { getDemoWeather, locationOptions, type DemoLocation } from "@/data/demoWeather";
import {
  morningBriefIds,
  morningBriefs,
  type BriefProductId,
  type BriefRecommendation,
  type BriefVertical,
} from "@/data/morningBriefs";

const heroEase = [0.22, 1, 0.36, 1] as const;

const products = [
  { name: "Yield", eyebrow: "Agriculture", description: "Daily crop intelligence for irrigation, planting, harvest timing, and disease prevention.", icon: Leaf, accent: "#16806a", metric: "18% water saved" },
  { name: "Alpha", eyebrow: "Financial markets", description: "See how weather patterns move commodities, utilities, transportation, and energy exposure.", icon: BarChart3, accent: "#3568a9", metric: "89% signal confidence" },
  { name: "Route", eyebrow: "Logistics", description: "Predict shipping delays, optimize routes, and act before severe weather hits the network.", icon: Truck, accent: "#5d6b82", metric: "9h delay avoided" },
  { name: "Grid", eyebrow: "Energy", description: "Anticipate demand, grid stress, outages, and the next best maintenance window.", icon: Zap, accent: "#b17624", metric: "+8% capacity planned" },
  { name: "Field", eyebrow: "Construction", description: "Find safe work windows, manage weather risk, and keep crews moving with confidence.", icon: Building2, accent: "#8c5b42", metric: "2 safe windows" },
  { name: "EventIQ", eyebrow: "Live events", description: "Coordinate guest comfort, staffing, contingency planning, and operational readiness.", icon: Sparkles, accent: "#8364a6", metric: "4h earlier alert" },
  { name: "Shield", eyebrow: "Insurance", description: "Understand environmental exposure, evaluate risk, and improve underwriting decisions.", icon: Shield, accent: "#3f7775", metric: "-22% blind spots" },
  { name: "Flow", eyebrow: "Retail & supply chain", description: "Forecast demand shifts, inventory disruption, and regional supply chain impacts.", icon: Factory, accent: "#a15a62", metric: "12% fewer stockouts" },
];

const integrations = [
  { label: "Climate feeds", detail: "Sample conditions, forecasts, history, and severe alerts.", icon: CloudRain },
  { label: "Google Workspace & Teams", detail: "Bring calendars, schedules, and operating plans into context in your current workflows.", icon: BriefcaseBusiness },
  { label: "Slack", detail: "Deliver recommendations where teams already coordinate.", icon: MessageSquare },
  { label: "CRM", detail: "Connect customer demand and account context.", icon: Network },
  { label: "ERP", detail: "Tie recommendations to inventory, finance, and operations.", icon: Database },
  { label: "IoT Sensors", detail: "Blend local telemetry with the wider climate signal.", icon: RadioTower },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Clim.AI home">
      <span className="grid size-8 place-items-center rounded-[9px] bg-[#14283b] text-white shadow-[0_4px_12px_rgba(20,40,59,.16)]">
        <CloudRain className="size-[17px] stroke-[1.8]" />
      </span>
      {!compact && (
        <span className="text-[17px] font-semibold tracking-[-0.04em] text-[#14283b]">
          Clim<span className="text-[#2778bc]">.</span>AI
        </span>
      )}
    </a>
  );
}

function Button({
  children,
  variant = "primary",
  href = "#brief",
  onClick,
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  onClick?: () => void;
}) {
  const styles = {
    primary: "bg-[#14283b] text-white shadow-[0_8px_20px_rgba(20,40,59,.14)] hover:bg-[#203d57]",
    secondary:
      "border border-white/70 bg-white/70 text-[#14283b] backdrop-blur-sm hover:border-[#a9bfce] hover:bg-white/90",
    ghost: "text-[#577085] hover:bg-white/50 hover:text-[#14283b]",
  };
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-[9px] px-[18px] text-[13px] font-semibold transition-colors ${styles[variant]}`}
    >
      {children}
    </a>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2778bc]">
      <span className="h-px w-6 bg-[#65acd4]" />
      {children}
    </div>
  );
}

function GlobeGraphic() {
  return (
    <div
      className="hero-globe pointer-events-none absolute -right-[10%] top-[8%] hidden h-[520px] w-[520px] opacity-70 lg:block"
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-full border border-[#76b8d5]/30 shadow-[inset_-30px_-10px_80px_rgba(24,104,153,.08),0_0_80px_rgba(66,152,190,.08)]" />
      <div className="absolute inset-[4%] rounded-full border border-dashed border-[#76b8d5]/25" />
      <div className="absolute inset-[13%] rounded-full border border-[#76b8d5]/20 [transform:rotate(30deg)_scaleX(.48)]" />
      <div className="absolute inset-[13%] rounded-full border border-[#76b8d5]/20 [transform:rotate(-30deg)_scaleX(.48)]" />
      <div className="absolute left-[7%] right-[7%] top-1/2 border-t border-[#76b8d5]/20" />
      <div className="absolute left-[16%] right-[16%] top-[32%] border-t border-[#76b8d5]/15 [transform:rotate(20deg)]" />
      <div className="absolute left-[15%] right-[15%] top-[68%] border-t border-[#76b8d5]/15 [transform:rotate(-20deg)]" />
      <span className="absolute left-[22%] top-[26%] size-2 rounded-full bg-[#48a5c7] shadow-[0_0_0_6px_rgba(72,165,199,.12),0_0_16px_#48a5c7]" />
      <span className="absolute right-[22%] top-[42%] size-1.5 rounded-full bg-[#d7a44f] shadow-[0_0_0_5px_rgba(215,164,79,.13),0_0_12px_#d7a44f]" />
      <span className="absolute bottom-[22%] left-[42%] size-1.5 rounded-full bg-[#5bb889] shadow-[0_0_0_5px_rgba(91,184,137,.13),0_0_12px_#5bb889]" />
    </div>
  );
}

function RecommendationsPanel({
  product,
  icon: Icon,
  recommendations,
}: {
  product: string;
  icon: BriefVertical["icon"];
  recommendations: BriefRecommendation[];
}) {
  const tones = { green: "#16806a", blue: "#2778bc", amber: "#b17624" };
  return (
    <GlassPanel as="article" className="decision-card flex h-full flex-col p-5 ring-1 ring-[#8fc2da]/50">
      <div className="mb-5 flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-lg bg-[#2778bc]/10 text-[#2778bc]">
          <Icon className="size-4" />
        </span>
        <div>
          <p className="text-[10px] font-bold tracking-[0.17em] text-[#7790a1]">
            {product.toUpperCase()} · CLIM CORE
          </p>
          <p className="mt-0.5 text-[12px] font-medium text-[#14283b]">
            Today&apos;s recommendations
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-5">
        {recommendations.map((decision, index) => {
          const tone = tones[decision.tone];
          return (
            <div
              key={decision.title}
              className={index > 0 ? "border-t border-[#edf1f3]/80 pt-5" : ""}
            >
              <span
                className="inline-block rounded-full px-2.5 py-1 text-[10px] font-bold"
                style={{ background: `${tone}12`, color: tone }}
              >
                {decision.confidence} confidence
              </span>
              <h3 className="mt-3 text-[17px] font-semibold leading-[1.25] tracking-[-0.025em] text-[#14283b]">
                {decision.title}
              </h3>
              <p className="mt-2 text-[12px] leading-[1.6] text-[#6a8191]">{decision.detail}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-md bg-white/55 px-2.5 py-1.5 text-[10px] font-medium text-[#587083]">
                  Business impact: {decision.impact}
                </span>
                <span className="rounded-md bg-white/55 px-2.5 py-1.5 text-[10px] font-medium text-[#587083]">
                  {decision.drivers}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </GlassPanel>
  );
}

export default function MarketingDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<BriefProductId>("yield");
  const brief = morningBriefs[activeProduct];
  const [location, setLocation] = useState<DemoLocation>(morningBriefs.yield.defaultLocation);
  const [clock, setClock] = useState("09:41:08");
  const weather = getDemoWeather(location);
  const BriefIcon = brief.icon;
  const reduceMotion = useReducedMotion();

  function selectProduct(id: BriefProductId) {
    setActiveProduct(id);
    setLocation(morningBriefs[id].defaultLocation);
    setBriefOpen(false);
  }

  useEffect(() => {
    const timer = window.setInterval(
      () => setClock(new Date().toLocaleTimeString([], { hour12: false })),
      1000,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main id="top" className="min-h-screen overflow-hidden bg-[#fafbf9] text-[#14283b]">
      <nav className="relative z-20 border-b border-[#dfe8ed]/80 bg-[#fafbf9]/75 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-5 lg:px-8">
          <Logo />
          <div className="hidden items-center gap-7 text-[12px] font-medium text-[#5d7485] md:flex">
            <a href="#platform" className="transition-colors hover:text-[#14283b]">
              Platform
            </a>
            <a href="#products" className="transition-colors hover:text-[#14283b]">
              Products
            </a>
            <a href="#brief" className="transition-colors hover:text-[#14283b]">
              Intelligence
            </a>
            <a href="#vision" className="transition-colors hover:text-[#14283b]">
              Company
            </a>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <Button href="#brief" variant="ghost">
              Log in
            </Button>
            <Button href="#brief">
              Start free <ArrowRight className="size-3.5" />
            </Button>
          </div>
          <button
            className="rounded-lg p-2 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-[#dfe8ed] bg-white/90 px-5 py-4 backdrop-blur-md md:hidden">
            <div className="flex flex-col gap-3 text-sm">
              <a href="#platform" onClick={() => setMenuOpen(false)}>
                Platform
              </a>
              <a href="#products" onClick={() => setMenuOpen(false)}>
                Products
              </a>
              <a href="#brief" onClick={() => setMenuOpen(false)}>
                Intelligence
              </a>
              <Button href="#brief">
                Start free <ArrowRight className="size-3.5" />
              </Button>
            </div>
          </div>
        )}
      </nav>

      <section className="sky-plane relative border-b border-[#dfe8ed]">
        <Parallax offset={48} className="pointer-events-none absolute inset-0">
          <GlobeGraphic />
        </Parallax>
        <div className="relative mx-auto grid min-h-[590px] max-w-[1180px] items-center px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
          <motion.div
            className="max-w-[640px]"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: heroEase }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#2778bc] backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-[#3eae93] shadow-[0_0_0_4px_rgba(62,174,147,.1)]" />
              Climate intelligence, made actionable
            </div>
            <h1 className="max-w-[660px] text-[clamp(2.6rem,6.5vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-[#14283b]">
              Every business
              <br />
              <span className="text-[#2778bc]">runs on weather.</span>
            </h1>
            <p className="mt-7 max-w-[560px] text-[15px] leading-[1.65] tracking-[-0.01em] text-[#5d7485]">
              Clim.AI turns climate signals into the next best decision for agriculture, finance,
              logistics, energy, construction, insurance, retail, and events.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="#brief">
                Start free <ArrowRight className="size-4" />
              </Button>
              <Button href="#platform" variant="secondary">
                <Play className="size-3.5 fill-current" /> See how it works
              </Button>
            </div>
            <div className="mt-12 flex items-center gap-6 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#76909f]">
              <span className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-[#4eb39b]" />
                Sample signal layer
              </span>
              <span className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-[#4e9ac4]" />
                Decision engine
              </span>
            </div>
          </motion.div>
          <motion.div
            className="relative mt-14 hidden lg:block"
            initial={reduceMotion ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: heroEase }}
          >
            <Parallax offset={28} className="ml-8 xl:ml-14">
              <ClimateSignalBoard location={location} />
            </Parallax>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-[#e2e9ec] bg-white/80 py-5 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-5 lg:px-8">
          <span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#8ba0ad]">
            Powered by sample climate data
          </span>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[11px] font-semibold text-[#79909d]">
            <span className="flex items-center gap-1.5">
              <CloudRain className="size-3.5 text-[#4e9ac4]" />
              Demo forecasts
            </span>
            <span className="flex items-center gap-1.5">
              <Database className="size-3.5 text-[#4e9ac4]" />
              Historical models
            </span>
            <span className="flex items-center gap-1.5">
              <Bell className="size-3.5 text-[#4e9ac4]" />
              Severe alerts
            </span>
            <span className="flex items-center gap-1.5">
              <Network className="size-3.5 text-[#4e9ac4]" />
              Business context
            </span>
          </div>
        </div>
      </section>

      <section id="platform" className="sky-plane-soft py-24">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
            <Reveal>
              <SectionLabel>Clim Core™</SectionLabel>
              <h2 className="max-w-[440px] text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.05em]">
                Weather is the signal.
                <br />
                <span className="text-[#74909f]">Decisions are the output.</span>
              </h2>
              <p className="mt-6 max-w-[400px] text-[13px] leading-[1.7] text-[#6a8191]">
                One intelligence engine translates the world&apos;s changing conditions into clear,
                accountable actions for the people running your business.
              </p>
              <div className="mt-6">
              <Button href="#brief" variant="ghost">
                Explore the intelligence layer <ArrowRight className="size-4" />
              </Button>
              </div>
            </Reveal>
            <Stagger className="grid gap-3 sm:grid-cols-2" delay={0.08}>
              <StaggerItem>
                <Parallax offset={18}>
                  <ClimateFeedPanel weather={weather} clock={clock} />
                </Parallax>
              </StaggerItem>
              <StaggerItem className="flex flex-col gap-3">
                <GlassPanel className="p-5">
                  <span className="grid size-9 place-items-center rounded-lg bg-[#eaf4ef]/90 text-[#16806a]">
                    <Layers3 className="size-4" />
                  </span>
                  <p className="mt-4 text-[13px] font-semibold">Risk engine</p>
                  <p className="mt-1 text-[11px] leading-[1.55] text-[#78909e]">
                    Business rules meet forecast confidence and operational context.
                  </p>
                </GlassPanel>
                <GlassPanel className="p-5">
                  <span className="grid size-9 place-items-center rounded-lg bg-[#f5efe2]/90 text-[#b17624]">
                    <Sparkles className="size-4" />
                  </span>
                  <p className="mt-4 text-[13px] font-semibold">AI reasoning</p>
                  <p className="mt-1 text-[11px] leading-[1.55] text-[#78909e]">
                    Every recommendation explains what changed and what to do next.
                  </p>
                </GlassPanel>
              </StaggerItem>
            </Stagger>
          </div>
        </div>
      </section>

      <section id="brief" className="sky-plane border-y border-[#dfe8ed] py-24">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <Reveal className="mb-8">
            <SectionLabel>Your first morning brief</SectionLabel>
            <h2 className="max-w-[650px] text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.05em]">
              A clear answer to
              <br />
              <span className="text-[#2778bc]">“What should I do today?”</span>
            </h2>
          </Reveal>

          <div className="mb-6 flex flex-col gap-4 sm:flex-row items-center justify-center sm:items-end sm:justify-between">
            <div
              role="tablist"
              aria-label="Morning brief product"
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              {morningBriefIds.map((id) => {
                const item = morningBriefs[id];
                const selected = id === activeProduct;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`brief-tab-${id}`}
                    onClick={() => selectProduct(id)}
                    className={`relative -mb-px pb-3 text-[12px] font-semibold tracking-[-0.01em] transition-colors ${
                      selected
                        ? "text-[#14283b]"
                        : "text-[#7a91a1] hover:text-[#14283b]"
                    }`}
                  >
                    {item.product}
                    {selected && (
                      <span
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full"
                        style={{ background: item.accent }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="relative z-20 mb-2 flex shrink-0 items-center gap-2 rounded-lg border border-white/70 bg-white/55 px-3 py-2 backdrop-blur-sm">
              <Globe2 className="size-3.5 text-[#2778bc]" />
              <SelectMenu
                value={location}
                options={[...locationOptions]}
                onChange={(value) => setLocation(value as DemoLocation)}
                label="Morning brief location"
              />
            </div>
          </div>

          <div
            className="grid gap-4 lg:grid-cols-[1.15fr_.85fr] lg:items-stretch"
            role="tabpanel"
            aria-labelledby={`brief-tab-${activeProduct}`}
          >
            <Reveal y={32}>
            <GlassPanel className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className="text-[10px] font-bold uppercase tracking-[.18em]"
                    style={{ color: brief.accent }}
                  >
                    {brief.product} · {brief.industry}
                  </p>
                  <p className="mt-1 text-[12px] text-[#78909e]">
                    {brief.client} · {location} · updated {clock}
                  </p>
                  <p className="mt-3 max-w-[520px] text-[14px] font-medium leading-[1.4] tracking-[-0.02em] text-[#14283b]">
                    {brief.decisionFocus}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-bold text-[#3c9d83]">
                  <span className="size-1.5 rounded-full bg-[#3c9d83]" />
                  Demo
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg bg-white/50 p-3 backdrop-blur-sm">
                  <p className="text-[10px] text-[#8499a5]">Current</p>
                  <p className="mt-1 text-[22px] font-semibold tracking-[-.05em]">
                    {weather.current.temperature}°
                  </p>
                  <p className="text-[10px] capitalize text-[#657f8e]">
                    {weather.current.description}
                  </p>
                </div>
                <div className="rounded-lg bg-white/50 p-3 backdrop-blur-sm">
                  <p className="text-[10px] text-[#8499a5]">Today</p>
                  <p className="mt-1 text-[22px] font-semibold tracking-[-.05em]">
                    {weather.forecast[0].temperature}°
                  </p>
                  <p className="text-[10px] text-[#657f8e]">
                    {weather.forecast[0].rainProbability}% rain probability
                  </p>
                </div>
                {brief.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg bg-white/50 p-3 backdrop-blur-sm"
                  >
                    <p className="text-[10px] text-[#8499a5]">{stat.label}</p>
                    <p
                      className="mt-1 text-[22px] font-semibold tracking-[-.05em]"
                      style={{ color: brief.accent }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-[#657f8e]">{stat.hint}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#edf1f3]/80 pt-4">
                <span className="flex items-center gap-2 text-[11px] text-[#6a8191]">
                  <BriefIcon className="size-3.5" style={{ color: brief.accent }} />
                  {brief.shiftCue}
                </span>
                <button
                  type="button"
                  onClick={() => setBriefOpen((open) => !open)}
                  className="text-[11px] font-semibold text-[#2778bc] hover:text-[#14283b]"
                >
                  {briefOpen ? "Hide detail" : "View brief detail"}{" "}
                  <ChevronDown
                    className={`ml-1 inline size-3 transition-transform duration-200 ${briefOpen ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
              {briefOpen && (
                <div className="mt-4 rounded-lg border border-[#cfe3eb]/80 bg-white/45 p-4 text-[12px] leading-[1.6] text-[#587083] backdrop-blur-sm">
                  {brief.whyDetail}
                  <span className="mt-2 block text-[10px] uppercase tracking-[0.14em] text-[#8ba0ad]">
                    Clim Core · sample signal
                  </span>
                </div>
              )}
              <ClimateChart data={weather.forecast} />
            </GlassPanel>
            </Reveal>
            <Reveal delay={0.12} y={40} className="h-full">
              <Parallax offset={22} className="h-full">
                <RecommendationsPanel
                  product={brief.product}
                  icon={brief.icon}
                  recommendations={brief.recommendations}
                />
              </Parallax>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-[1180px] px-5 py-24 lg:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel>One engine. Eight ways to act.</SectionLabel>
            <h2 className="max-w-[600px] text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.05em]">
              Built for the decisions
              <br />
              <span className="text-[#74909f]">your industry makes.</span>
            </h2>
          </div>
          <p className="max-w-[320px] text-[13px] leading-[1.6] text-[#6a8191]">
            Purpose-built workspaces, powered by the same climate intelligence engine.
          </p>
        </Reveal>
        <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <StaggerItem key={product.name}>
                <GlassPanel
                  as="article"
                  className="group h-full p-5 transition-all hover:-translate-y-1 hover:border-[#b3cfdb] hover:shadow-[0_14px_30px_rgba(39,73,97,.08)]"
                >
                  <div className="flex items-start justify-between">
                    <span
                      className="grid size-9 place-items-center rounded-lg"
                      style={{ color: product.accent, background: `${product.accent}12` }}
                    >
                      <Icon className="size-4" />
                    </span>
                    <ArrowRight className="size-4 text-[#b2c2cb] transition-transform group-hover:translate-x-1 group-hover:text-[#2778bc]" />
                  </div>
                  <p
                    className="mt-6 text-[10px] font-bold uppercase tracking-[.16em]"
                    style={{ color: product.accent }}
                  >
                    {product.eyebrow}
                  </p>
                  <h3 className="mt-1 text-[20px] font-semibold tracking-[-.045em]">{product.name}</h3>
                  <p className="mt-2 min-h-[70px] text-[12px] leading-[1.55] text-[#708694]">
                    {product.description}
                  </p>
                  <div className="mt-5 border-t border-[#edf1f3]/80 pt-3 text-[10px] font-semibold text-[#65808f]">
                    {product.metric}
                  </div>
                </GlassPanel>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      <section id="vision" className="border-y border-[#dfe8ed] bg-[#14283b] py-24 text-white">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:px-8">
          <Reveal>
            <SectionLabel>Beyond weather</SectionLabel>
            <h2 className="max-w-[500px] text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.08] tracking-[-.05em]">
              The operating system for{" "}
              <span className="text-[#7cc3df]">climate-aware decisions.</span>
            </h2>
            <p className="mt-6 max-w-[440px] text-[13px] leading-[1.7] text-[#b7cbd6]">
              Insights discovered in one industry improve recommendations across every other
              product. Weather is the first signal. The network becomes the advantage.
            </p>
            <div className="mt-6">
            <Button href="#top" variant="secondary">
              Meet Clim Core™ <ArrowRight className="size-3.5" />
            </Button>
            </div>
          </Reveal>
          <Stagger className="grid gap-2 sm:grid-cols-2" delay={0.1}>
            <StaggerItem className="col-span-full">
              <div className="rounded-xl border border-white/10 bg-white/[.06] p-5 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.17em] text-[#91cde0]">
                  <Network className="size-3.5" />
                  Shared intelligence layer. Connected to your business.
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Forecasting", "Risk analysis", "AI reasoning", "Business rules", "Automation", "Historical data"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[.05] px-3 py-1.5 text-[10px] text-[#c0d3dc]"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </StaggerItem>
            {integrations.map(({ label, detail, icon: Icon }, index) => (
              <StaggerItem key={label}>
                <div className="h-full rounded-xl border border-white/10 bg-white/[.04] p-4 backdrop-blur-sm">
                  <span className="text-[10px] text-[#86b6c8]">0{index + 1}</span>
                  <div className="mt-4 flex items-center gap-2 text-[#dce8ed]">
                    <Icon className="size-4" />
                    <p className="text-[12px] font-semibold">{label}</p>
                  </div>
                  <p className="mt-2 text-[10px] leading-[1.5] text-[#9db8c5]">{detail}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-20 lg:px-8">
        <Reveal y={20}>
          <GlassPanel className="flex flex-col items-start justify-between gap-8 px-7 py-10 md:flex-row md:items-center md:px-12">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#2778bc]">
                Start with one decision
              </p>
              <h2 className="mt-3 max-w-[570px] text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold leading-[1.08] tracking-[-.05em]">
                Make weather work for your business.
              </h2>
            </div>
            <Button href="#brief">
              Start free <ArrowRight className="size-4" />
            </Button>
          </GlassPanel>
        </Reveal>
      </section>

      <footer className="border-t border-[#dfe8ed] bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-5 px-5 py-8 text-[11px] text-[#78909e] md:flex-row md:items-center lg:px-8">
          <div className="flex items-center gap-4">
            <Logo compact />
            <span>Climate intelligence for every operator.</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#platform" className="hover:text-[#14283b]">
              Platform
            </a>
            <a href="#products" className="hover:text-[#14283b]">
              Products
            </a>
            <a href="#vision" className="hover:text-[#14283b]">
              About
            </a>
            <span>© 2026 Clim.AI</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
