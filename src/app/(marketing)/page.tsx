import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Coins,
  Gift,
  Layers,
  MapPin,
  Smartphone,
} from "lucide-react";

import { HeroPreview } from "@/components/marketing/hero-preview";
import { Pricing } from "@/components/marketing/pricing";
import { Section, SectionIntro } from "@/components/marketing/section";
import { MembershipCard } from "@/components/shared/membership-card";
import { Button } from "@/components/ui/button";
import { getPublicPlans } from "@/lib/api/public";

const features = [
  { icon: Coins, title: "Points & XP", description: "Reward every euro and every visit. Set earn rates, bonuses and expiry in minutes — no developer needed." },
  { icon: Layers, title: "Tiers that motivate", description: "Silver, Gold or your own names. Multipliers and perks that make regulars feel recognised." },
  { icon: Gift, title: "Rewards catalogue", description: "Free coffee, discounts, merchandise or experiences, with stock limits and tier-exclusive rewards." },
  { icon: MapPin, title: "Every location", description: "One program across all your branches. Compare performance and manage staff per location." },
  { icon: Smartphone, title: "Digital membership cards", description: "Customers carry your card in the LOOP app. Wallet passes for iOS and Android are on the way." },
  { icon: BarChart3, title: "Insights that matter", description: "Repeat-visit rate, redemptions and member growth. Clear numbers, no vanity metrics." },
];

const steps = [
  { title: "Create your program", description: "Pick your earn rate, design your card and add a few rewards. Most businesses are live within an afternoon." },
  { title: "Customers join in seconds", description: "A QR code at the counter is all it takes. No app download required for the first visit." },
  { title: "Watch them come back", description: "Points, tiers and timely rewards turn first-time visitors into regulars — and LOOP shows you exactly how." },
];

const faqs = [
  { q: "Do my customers need to download an app?", a: "No. Customers can join with their phone number or email at the counter. The LOOP app is optional and adds their card, rewards and history in one place." },
  { q: "Does LOOP work with my point-of-sale system?", a: "Staff can award points from any tablet or phone using the LOOP staff app. Direct POS and API integrations are available on the Business plan." },
  { q: "Where is our data stored?", a: "All data is stored in ISO-certified data centres in Frankfurt, Germany. LOOP is fully GDPR compliant and we sign a data processing agreement with every customer." },
  { q: "Can I change plans later?", a: "Yes. Upgrade or downgrade at any time from your subscription settings. Upgrades are prorated; downgrades take effect at the next renewal." },
];

const partners = ["Fjord Coffee Roasters", "Green Bowl", "Maison Laurent", "Kinetic Studio", "Saltwater Poke", "Nordlys Bakehouse"];

export default async function HomePage() {
  const plans = await getPublicPlans();
  return (
    <>
      <section className="relative overflow-hidden pt-16 pb-28 sm:pt-24 sm:pb-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Link
              href="/#customers"
              className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background py-1 pr-3 pl-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="rounded-full bg-brand-soft px-2 py-0.5 text-brand-strong">New</span>
              One customer app for every LOOP card
              <ArrowRight className="size-3" />
            </Link>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Loyalty that brings customers back.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
              LOOP gives cafés, shops and studios a complete loyalty program — points, tiers, rewards and digital
              membership cards — that you launch in an afternoon and run across every location.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" className="h-10 px-5" asChild>
                <Link href="/register">Start 14-day free trial</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-10 px-5" asChild>
                <Link href="/login">
                  Explore the live demo
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">No credit card required · GDPR compliant · Hosted in the EU</p>
          </div>
          <div className="mt-16 sm:mt-20">
            <HeroPreview />
          </div>
        </div>
      </section>

      <section className="border-y bg-surface py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="mb-6 text-center text-[13px] text-muted-foreground">
            Trusted by 1,200+ independent businesses in 14 European countries
          </p>
          <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-5 text-center sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((name, i) => (
              <li
                key={name}
                className={[
                  "text-[15px] text-foreground/45",
                  ["font-semibold tracking-tight", "font-medium tracking-[0.18em] uppercase text-xs", "font-serif italic", "font-semibold tracking-[0.08em] uppercase text-[13px]", "font-medium", "font-mono text-sm"][i],
                ].join(" ")}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="features">
        <SectionIntro
          eyebrow="Product"
          title="Everything a modern loyalty program needs. Nothing it doesn’t."
          description="LOOP replaces paper stamp cards and clunky enterprise tools with a focused platform your team will actually enjoy using."
        />
        <div className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="bg-card p-7">
              <span className="flex size-9 items-center justify-center rounded-lg border bg-surface">
                <feature.icon className="size-4 text-brand" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[15px] font-medium">{feature.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
        <dl className="mt-10 grid gap-6 text-[13px] sm:grid-cols-4">
          {[
            ["GDPR by design", "Consent tracking and data export built in."],
            ["EU hosting", "Frankfurt data centres, encrypted at rest."],
            ["SEPA billing", "Pay by direct debit or card, VAT handled."],
            ["Six languages", "EN, DE, FR, IT, CS and SK out of the box."],
          ].map(([title, text]) => (
            <div key={title} className="border-l-2 border-brand/70 pl-4">
              <dt className="font-medium">{title}</dt>
              <dd className="mt-1 text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="how-it-works" className="border-t bg-surface">
        <SectionIntro eyebrow="How it works" title="Live in an afternoon. Results within weeks." />
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="relative border-t pt-6">
              <span className="absolute -top-px left-0 h-px w-12 bg-brand" aria-hidden="true" />
              <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
              <h3 className="mt-3 text-lg font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="customers">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionIntro
              eyebrow="For your customers"
              title="One app for every card in their pocket."
              description="Customers collect points at every LOOP business, see their level and redeem rewards with a single code — a consumer experience that feels as polished as the brands they love."
            />
            <ul className="-mt-6 space-y-3 text-[14px]">
              {["Every membership in one place", "Clear progress to the next level", "Redeem rewards in two taps", "Wallet passes coming in 2027"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Button variant="outline" className="mt-8" asChild>
              <Link href="/customer">
                Open the customer demo
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="relative mx-auto aspect-[1/0.95] w-full max-w-sm" aria-hidden="true">
            {[
              { businessName: "Green Bowl", programName: "Vienna Mariahilf", tier: "Member", points: 1050, cardNumber: "6012 7745 2290", color: "#23443A" },
              { businessName: "Kinetic Fitness Studio", programName: "Bratislava", tier: "Silver", points: 2150, cardNumber: "5530 1288 0412", color: "#1E1C1A" },
              { businessName: "Kaffee Morgenrot", programName: "Morgenrot Friends", tier: "Gold", points: 1240, cardNumber: "4821 0093 7710", color: "#B4421E" },
            ].map((card, index) => (
              <div
                key={card.businessName}
                className="absolute inset-x-0 origin-top transition-transform"
                style={{ top: `${index * 17}%`, transform: `scale(${0.9 + index * 0.05})` }}
              >
                <MembershipCard showCode={index === 2} data={{ ...card, memberName: "Lena Horváth" }} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="pricing" className="border-t bg-surface">
        <SectionIntro
          align="center"
          eyebrow="Pricing"
          title="Simple pricing that grows with you"
          description="Start small and upgrade when you open your next location."
        />
        <Pricing plans={plans} />
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionIntro eyebrow="FAQ" title="Questions, answered" description="Can’t find what you’re looking for? Write to hello@loop.eu." />
          <div className="divide-y border-y">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="text-xl leading-none font-light text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-8 text-[14px] leading-relaxed text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-foreground px-8 py-12 text-background sm:px-12 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Turn first visits into regulars.</h2>
              <p className="mt-2 text-[15px] text-background/65">Set up your program today — free for 14 days.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="h-10 bg-brand px-5 text-brand-foreground hover:bg-brand/90" asChild>
                <Link href="/register">Start free trial</Link>
              </Button>
              <Button size="lg" variant="ghost" className="h-10 px-5 text-background hover:bg-background/10 hover:text-background" asChild>
                <Link href="/login">View demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
