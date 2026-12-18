import React from "react";
import { Link } from "@tanstack/react-router";
import {
  Compass,
  FileSpreadsheet,
  GraduationCap,
  HardHat,
  Layers,
  Recycle,
  Trees,
  Users,
  Download,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SDGBadgeStrip } from "@/components/brand/SDGBadgeStrip";
import { CountUpValue } from "@/components/brand/CountUpValue";
import {
  DOWNLOADS,
  GOLDEN_PALMS_CASE,
  HOME_METRICS,
  HOME_PILLARS,
  HOME_SERVICE_TEASERS,
  PARTNERS_DATA,
  SDG_LIST,
} from "@/data/siteData";

const PILLAR_ICONS = [Recycle, Trees, Users, GraduationCap];

const TEASER_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Recycle,
  Trees,
  FileSpreadsheet,
  HardHat,
  GraduationCap,
  Compass,
};

export const HomePage: React.FC = () => {
  const companyProfileDoc = DOWNLOADS[0];

  return (
    <div className="bg-paper text-charcoal">
      {/* 1.1 HERO — Full-bleed documentary photograph + 15s rotating WR logo mark */}
      <section className="relative min-h-[82vh] flex items-end bg-brand-green-950 text-white overflow-hidden">
        <img
          src="/images/hero_banner.jpg"
          alt="Waste workers operating a sorting line at a material recovery facility"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-green-950 via-brand-green-950/75 to-brand-green-900/40"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-16 sm:pb-24">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-4">
              <BrandLogo speed="feature" tone="dark" size="sm" showWordmark={false} />
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-paper/85">
                Waste Recyclist · Delhi NCR
              </p>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] leading-[1.06] text-paper">
              Waste is not the end. It&apos;s the beginning of a system.
            </h1>

            <p className="font-serif italic text-lg sm:text-xl text-paper/90 leading-relaxed max-w-2xl">
              We design circular waste systems, audit carbon footprints, train the people who run them, and hand every client a monthly climate record.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" variant="terracotta">
                <Link to="/contact">Partner with us</Link>
              </Button>
              <Button asChild size="lg" variant="outlineLight">
                <Link to="/impact">See our impact</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 1.2 OPENING NARRATIVE */}
      <section className="border-b border-rule bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-charcoal">
                Every kilogram has a consequence
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-[1.05rem] text-charcoal-muted leading-[1.75]">
              <p>
                When an organisation hands us its waste, it is not signing up for a pickup service. It is signing up for a measurable environmental outcome.
              </p>
              <p>
                Every month, we weigh what you generate. We separate it into biodegradable, non-biodegradable, and hazardous streams. We compost what can be composted, recycle what can be recycled, and account for what must go to landfill — then tell you exactly how much did not.
              </p>
              <p>
                Then we go further. We calculate the greenhouse gas emissions avoided. We calculate the trees saved. We calculate how many trees would have been needed to absorb the CO2 your site did not release.
              </p>
              <p className="font-serif italic text-xl sm:text-2xl text-forest pt-2">
                Not a bill. A carbon audit with your name on it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1.3 FOUR PILLARS */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="max-w-2xl mb-14 space-y-3">
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-forest">
              Operating Architecture
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Our work sits on four pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOME_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] || Layers;
              return (
                <article
                  key={pillar.num}
                  className="bg-paper-light border border-rule rounded-[4px] p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <span className="inline-flex items-center justify-center w-10 h-10 border border-forest/25 bg-forest-tint text-forest rounded-[3px]">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-serif text-sm text-terracotta">
                        Pillar {idx + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-charcoal">
                        {pillar.title}
                      </h3>
                      <p className="font-serif italic text-sm text-charcoal-muted mt-1">
                        {pillar.subline}
                      </p>
                    </div>
                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-rule/80">
                    <SDGBadgeStrip sdgs={pillar.sdgs} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1.4 METRICS BAND — One number per tile, min 120px height, yellow highlight */}
      <section className="border-b border-rule bg-brand-green-950 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="max-w-2xl mb-12 space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl text-paper">
              Fifteen years, on the ground
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-paper/15 border border-paper/15">
            {HOME_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-brand-green-950 p-7 min-h-[140px] flex flex-col justify-between gap-3"
              >
                <div className="font-serif text-3xl sm:text-[2.2rem] leading-none text-terracotta-tint">
                  <CountUpValue
                    target={metric.countTarget}
                    suffix={metric.suffix}
                    fallback={metric.value}
                  />
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-sans font-medium text-paper">
                    {metric.label}
                  </div>
                  <div className="text-xs font-sans text-paper/65 leading-snug">
                    {metric.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-xs font-sans text-paper/65 max-w-2xl">
            Figures verified through monthly operational reporting. Full methodology available on request.
          </p>
        </div>
      </section>

      {/* 1.5 SERVICE TEASER CARDS */}
      <section className="border-b border-rule bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div className="space-y-2">
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                What we do
              </h2>
              <p className="font-serif italic text-lg text-charcoal-muted">
                Eight services. One integrated partner.
              </p>
            </div>
            <Button asChild variant="outline" size="default">
              <Link to="/services" className="inline-flex items-center gap-2">
                View all services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOME_SERVICE_TEASERS.map((card) => {
              const Icon = TEASER_ICON_MAP[card.icon] || Recycle;
              return (
                <Link
                  key={card.title}
                  to={card.to as "/services"}
                  className="bg-paper border border-rule hover:border-forest rounded-[4px] p-7 flex flex-col justify-between gap-6 transition-colors"
                >
                  <div className="space-y-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 border border-forest/20 bg-paper-light text-forest rounded-[3px]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-charcoal">
                        {card.title}
                      </h3>
                      <p className="font-serif italic text-sm text-charcoal-muted mt-1">
                        {card.subline}
                      </p>
                    </div>
                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      {card.body}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-rule/80">
                    <SDGBadgeStrip sdgs={card.sdgs} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1.6 CASE SHOWCASE — The Golden Palms Hotel & Spa */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-forest">
                Case Showcase
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
                A real month. Real numbers.
              </h2>
              <p className="font-serif italic text-base text-charcoal-muted">
                {GOLDEN_PALMS_CASE.client} · {GOLDEN_PALMS_CASE.location} · {GOLDEN_PALMS_CASE.period}
              </p>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                {GOLDEN_PALMS_CASE.summary}
              </p>
              <div className="pt-2">
                <Button asChild variant="default">
                  <Link to="/impact/case-study">
                    See the full monthly report
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {/* 3 data tiles, min-height 120px, one number per tile */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {GOLDEN_PALMS_CASE.headlineTiles.map((tile) => (
                  <div
                    key={tile.label}
                    className="bg-paper-light border border-rule rounded-[4px] p-6 min-h-[140px] flex flex-col justify-between"
                  >
                    <div className="font-serif text-3xl text-terracotta leading-tight">
                      <CountUpValue
                        target={tile.countTarget}
                        suffix={tile.suffix}
                        fallback={tile.value}
                      />
                    </div>
                    <div className="pt-3">
                      <div className="text-sm font-medium text-charcoal">
                        {tile.label}
                      </div>
                      <div className="text-xs text-charcoal-soft mt-0.5">
                        {tile.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="overflow-hidden border border-rule rounded-[4px]">
                <img
                  src="/images/mrf_baling.jpg"
                  alt="Baled dry waste weighed and prepared for authorised recycling dispatch"
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.7 PARTNERS & CLIENTS */}
      <section className="border-b border-rule bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-14">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Who we work with
            </h2>
            <p className="font-serif italic text-lg text-charcoal-muted">
              Government bodies, corporates, NGOs, and academic institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Current Engagement */}
            <div className="lg:col-span-5 bg-forest-tint border border-forest/25 rounded-[4px] p-8 space-y-4">
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.15em] text-forest">
                Current Engagement
              </p>
              <h3 className="font-serif text-2xl text-charcoal">
                {PARTNERS_DATA.currentEngagement.name}
              </h3>
              <p className="font-serif italic text-sm text-charcoal-muted">
                {PARTNERS_DATA.currentEngagement.role}
              </p>
              <ul className="space-y-2.5 pt-2 text-sm text-charcoal leading-relaxed">
                {PARTNERS_DATA.currentEngagement.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-terracotta mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* NGO & Institutional + Corporate & Government */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-5">
                <h3 className="font-serif text-xl text-charcoal pb-2 border-b border-rule">
                  NGO &amp; Institutional Partners
                </h3>
                <ul className="space-y-4">
                  {PARTNERS_DATA.ngoInstitutional.map((p) => (
                    <li key={p.name} className="space-y-0.5">
                      <div className="text-sm font-semibold text-charcoal">{p.name}</div>
                      <div className="text-xs text-charcoal-muted leading-relaxed">
                        {p.detail}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5">
                <h3 className="font-serif text-xl text-charcoal pb-2 border-b border-rule">
                  Corporate &amp; Government
                </h3>
                <ul className="space-y-4">
                  {PARTNERS_DATA.corporateGovernment.map((p) => (
                    <li key={p.name} className="space-y-0.5">
                      <div className="text-sm font-semibold text-charcoal">{p.name}</div>
                      <div className="text-xs text-charcoal-muted leading-relaxed">
                        {p.detail}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.8 SDG BAND */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
                We work under the SDGs — not alongside them
              </h2>
              <p className="text-sm sm:text-base text-charcoal-muted leading-[1.75]">
                Waste Recyclist does not treat the SDGs as a reporting label. They are our design framework. SDG 11 is where we live. SDG 12 is our method. SDG 13 is our measurable outcome. SDG 8 is our promise to people. SDG 4 is our multiplier. SDG 15 and SDG 3 are the ground we protect. And SDG 17 is how we scale.
              </p>
              <Link
                to="/impact/sdg-mapping"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-forest underline underline-offset-4 hover:text-forest-dark"
              >
                See our SDG mapping
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {SDG_LIST.map((sdg) => (
                  <Link
                    key={sdg.number}
                    to="/impact/sdg-mapping"
                    className="p-3.5 min-h-[108px] rounded-[3px] text-white flex flex-col justify-between transition-opacity hover:opacity-90"
                    style={{ backgroundColor: sdg.color }}
                  >
                    <span className="font-serif text-2xl font-medium leading-none">
                      {sdg.number}
                    </span>
                    <span className="text-[10px] font-sans font-semibold leading-tight uppercase tracking-wide">
                      {sdg.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.9 CLOSING CTA */}
      <section className="bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-3xl space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-[1.1]">
              Have a waste challenge, a carbon target, or a CSR mandate?
            </h2>
            <p className="font-serif italic text-xl text-charcoal-muted">
              Let&apos;s build a model together.
            </p>
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" variant="default">
                <Link to="/contact">Talk to us</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={companyProfileDoc.href} download={companyProfileDoc.filename} className="inline-flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download company profile
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
