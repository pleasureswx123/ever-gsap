import { BadgeCheck, CalendarClock, CheckCircle2, Database, Users, Brain, BarChart3, Shield, Server, KeyRound, FileText, PlugZap } from "lucide-react";
import {useGSAP} from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

function PlanCard({ plan }) {
  const { title, price, subtitle, features, cta, featured } = plan;
  const base = "rounded-2xl border p-6 md:p-8 flex flex-col justify-between h-full";
  const normal = "bg-zinc-900/60 border-zinc-800";
  const highlight = "bg-zinc-600/30 border-zinc-600/60 ring-1 ring-zinc-500/40";
  return (
    <div data-featured={featured ? "true" : "false"} className={`${base} plan-card ${featured ? highlight : normal}`}>
      <div>
        <h3 className="text-2xl font-semibold mb-1">{title}</h3>
        <p className="text-white/70 text-lg mb-4">{price}</p>
        {subtitle && (
          <p className="text-sm text-white/60 border-t border-white/10 pt-4">{subtitle}</p>
        )}
        <ul className="mt-6 space-y-3">
          {features.map(({ icon: RawIcon, text }, idx) => {
            const IconComp = featured ? CheckCircle2 : RawIcon;
            return (
              <li key={idx} className="flex items-start gap-3 text-sm text-white/90">
                <IconComp className={featured ? "size-4 mt-0.5 text-emerald-300" : "size-4 mt-0.5 text-white/60"} />
                <span className="leading-6">{text}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <button
        className={`mt-8 w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
          featured
            ? "bg-white text-black hover:bg-white/90"
            : "bg-zinc-800 text-white hover:bg-zinc-700"
        }`}
      >
        {cta}
      </button>
    </div>
  );
}

export default function Pricing() {
  const plans = [
    {
      title: "Hobby",
      price: "Free",
      subtitle:
        "Perfect for developers and small teams that want to get started with EverMem.",
      features: [
        { icon: Database, text: "10,000 memories" },
        { icon: Users, text: "Unlimited end users" },
        { icon: CalendarClock, text: "1000 retrieval API calls/month" },
        { icon: BadgeCheck, text: "Community Support" },
      ],
      cta: "Start for Free",
    },
    {
      title: "Starter",
      price: "$ 19/month",
      subtitle:
        "Perfect for growing teams that need more power and flexibility.",
      features: [
        { icon: Database, text: "50,000 memories" },
        { icon: Users, text: "Unlimited end users" },
        { icon: CalendarClock, text: "5,000 retrieval API calls/month" },
        { icon: BadgeCheck, text: "Community Support" },
      ],
      cta: "Buy Now",
    },
    {
      title: "Pro",
      price: "$ 249/month",
      subtitle:
        "Ideal for growing businesses that need a reliable, managed solution with generous free usage.",
      features: [
        { icon: Database, text: "Unlimited memories" },
        { icon: Users, text: "Unlimited end users" },
        { icon: CalendarClock, text: "50,000 retrieval API calls/month" },
        { icon: Shield, text: "Private Slack Channel" },
        { icon: Brain, text: "Graph Memory" },
        { icon: BarChart3, text: "Advanced Analytics" },
        { icon: CheckCircle2, text: "Multiple projects support" },
      ],
      cta: "Buy Now",
      featured: true,
    },
    {
      title: "Enterprise",
      price: "Flexible Pricing",
      subtitle:
        "Designed for large organizations with advanced security, compliance, and scalability needs.",
      features: [
        { icon: Database, text: "Unlimited memories" },
        { icon: Users, text: "Unlimited end users" },
        { icon: CalendarClock, text: "Unlimited API calls" },
        { icon: Shield, text: "Private Slack Channel" },
        { icon: Brain, text: "Graph Memory" },
        { icon: BarChart3, text: "Advanced Analytics" },
        { icon: Server, text: "On-prem deployment" },
        { icon: KeyRound, text: "SSO" },
        { icon: FileText, text: "Audit Logs" },
        { icon: PlugZap, text: "Custom Integrations" },
      ],
      cta: "Contact Us",
    },
  ];
  const containerRef = useRef();

  useGSAP(() => {
    // const tl = gsap.timeline({
    //   scrollTrigger: {
    //     trigger: containerRef.current,
    //     start: 'top center',
    //     end: 'bottom bottom',
    //     scrub: true,
    //     markers: true,
    //   },
    // });

    // tl.from('.pricing-badge', { opacity: 0, y: 16, duration: 0.6, ease: 'power2.out' })
    //   .from('.pricing-title', { opacity: 0, y: 24, duration: 0.8, ease: 'expo.out' }, '<+0.1')
    //   .from('.plan-card', { opacity: 0, y: 40, duration: 0.6, stagger: 0.15, ease: 'power2.out' }, '<+0.2')
    //   .fromTo('.plan-card[data-featured="true"]', { scale: 0.96 }, { scale: 1, duration: 0.6, ease: 'expo.out' }, '<');

    gsap.from('.pricing-badge', { opacity: 0, y: 16, duration: 0.6, ease: 'power2.out' })
    gsap.from('.pricing-title', { opacity: 0, y: 24, duration: 0.8, ease: 'expo.out' })
    gsap.from('.plan-card', { opacity: 0, y: 40, duration: 0.6, stagger: 0.15, ease: 'power2.out' })
    gsap.fromTo('.plan-card[data-featured="true"]', { scale: 0.96 }, { scale: 1, duration: 0.6, ease: 'expo.out' });

  }, { scope: containerRef });

  return (
    <section id="pricing" ref={containerRef} className="relative w-full min-h-dvh flex items-center">
      <div className="container mx-auto px-5 py-40">
        <div className="col-center gap-3 mb-10 md:mb-16">
          <span className="pricing-badge inline-block rounded-full bg-white text-black px-3 py-1 text-xs font-medium">Pricing</span>
          <h2 className="pricing-title text-3xl md:text-5xl font-serif text-center text-white">Simple And Affordable</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-7">
          {plans.map((p, idx) => (
            <PlanCard key={idx} plan={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
