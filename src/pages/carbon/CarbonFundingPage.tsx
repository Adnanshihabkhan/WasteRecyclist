import React from "react";
import { Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { SDGBadgeStrip } from "@/components/brand/SDGBadgeStrip";
import { Button } from "@/components/ui/button";
import { CARBON_SUBNAV } from "@/pages/carbon/CarbonOverviewPage";

export const CarbonFundingPage: React.FC = () => {
  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="Carbon · Funding & Pilot"
        title="Urban forests, funding routes, and the pilot ask"
        subhead="Locally rooted offsets designed for Corporate CSR (Schedule VII) and government climate missions."
        breadcrumbs={[
          { label: "Carbon", to: "/carbon" },
          { label: "Funding & Pilot" },
        ]}
        actions={
          <Button asChild variant="default">
            <Link to="/contact" search={{ service: "Carbon Footprint" }}>
              Book a 20-minute walkthrough
            </Link>
          </Button>
        }
      />

      <SubNav items={CARBON_SUBNAV} ariaLabel="Carbon sections" />

      {/* 3.6 WHERE THE OFFSET SITS + 3.7 SOCIAL LAYER */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Urban forests, not distant plantations
              </h2>
              <p className="text-base text-charcoal-muted leading-relaxed">
                Unlike traditional afforestation programmes, this model plants where the emissions are generated.
              </p>
              <ul className="space-y-2.5 text-sm text-charcoal leading-relaxed">
                <li>• City forests on degraded urban land, institutional campuses, and community land</li>
                <li>• Native species selected for sequestration rate, biodiversity value, and medicinal or cosmetic application</li>
                <li>• Biodiversity habitat for native birds, insects, butterflies, bees, and small mammals</li>
                <li>• Air quality co-benefits — direct PM2.5 reduction in the city</li>
                <li>• Rainfall pattern support — documented urban forest benefit</li>
                <li>• Women-led employment in nursery, forestry, and processing</li>
              </ul>
              <blockquote className="pt-4 border-l-2 border-terracotta pl-5 font-serif italic text-xl sm:text-2xl text-charcoal">
                &ldquo;You can visit your offset. Photograph it. Bring your employees to it.&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-5">
              <figure className="border border-rule rounded-[4px] overflow-hidden bg-paper-light">
                <img
                  src="/images/plantation_drive.jpg"
                  alt="Native urban plantation creating biodiversity habitat"
                  className="w-full h-80 object-cover"
                />
                <figcaption className="p-4 text-xs text-charcoal-muted border-t border-rule">
                  Urban and peri-urban city forest plantation supporting sequestration, air quality, and biodiversity.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 3.7 Social Layer */}
          <div className="pt-14 border-t border-rule grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
                Carbon is the outcome. Employment is the method.
              </h2>
              <p className="font-serif italic text-sm text-charcoal-muted">
                Directly serving Schedule VII Item (iii) and SDG 5.
              </p>
              <div className="pt-2">
                <SDGBadgeStrip sdgs={[5, 8, 13, 15]} size="md" />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <ul className="space-y-2.5 text-sm text-charcoal leading-relaxed">
                <li>• Forestry and nursery management — 60%+ women participation target</li>
                <li>• Carbon auditing and data collection</li>
                <li>• Medicinal and cosmetic processing from selected tree species</li>
                <li>• Market development and distribution</li>
              </ul>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                <strong className="text-charcoal font-medium">Enterprise model:</strong>{" "}
                The medicinal and cosmetic value chain turns the plantation from a cost centre into a revenue-generating enterprise — allowing partial self-sustainability beyond the funding cycle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3.8 FUNDING ROUTES */}
      <section className="border-b border-rule bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              How this gets funded
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted">
              This programme has two designed funding pathways. Both are available. They can be combined.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-paper border border-rule rounded-[4px] p-8 space-y-5">
              <div>
                <p className="text-xs font-sans font-semibold uppercase tracking-widest text-forest">
                  Route A
                </p>
                <h3 className="font-serif text-2xl text-charcoal mt-1">
                  Corporate CSR
                </h3>
                <p className="font-serif italic text-sm text-charcoal-muted mt-1">
                  Legal basis: Schedule VII, Companies Act 2013.
                </p>
              </div>
              <ul className="space-y-2 text-sm text-charcoal leading-relaxed">
                <li>• Item (iv) — Environmental sustainability, ecological balance, flora and fauna, agroforestry, air, water: core programme</li>
                <li>• Item (iii) — Gender equality, empowering women: women-led forestry and enterprise</li>
                <li>• Item (x) — Rural development: peri-urban and rural plantation</li>
                <li>• Item (ii) — Education and environmental education: public awareness and school programmes</li>
              </ul>
              <div className="pt-3 border-t border-rule/80 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                  Engagement models
                </p>
                <ul className="space-y-1 text-sm text-charcoal">
                  <li>• Full programme underwriting</li>
                  <li>• Per-employee offset funding (top 100–500 employees)</li>
                  <li>• City forest sponsorship (named green asset)</li>
                  <li>• Consortium funding with shared visibility</li>
                </ul>
              </div>
              <p className="text-xs text-charcoal-muted leading-relaxed pt-2 border-t border-rule/80">
                <strong className="text-charcoal font-medium">Funder receives:</strong> BRSR Principle 6 and 8 reporting, ESG documentation, named visibility, employee offset certificates, annual verified impact report, TERI-SAS methodology review.
              </p>
            </article>

            <article className="bg-paper border border-rule rounded-[4px] p-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-sans font-semibold uppercase tracking-widest text-forest">
                    Route B
                  </p>
                  <h3 className="font-serif text-2xl text-charcoal mt-1">
                    Government Climate Funding
                  </h3>
                  <p className="font-serif italic text-sm text-charcoal-muted mt-1">
                    National and state climate, forestry, and urban missions.
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-charcoal leading-relaxed">
                  <li>• Green India Mission (NAPCC) — afforestation, ecosystem restoration</li>
                  <li>• CAMPA — afforestation on degraded land, urban forests</li>
                  <li>• State Climate Change Cells — climate resilience, urban heat island</li>
                  <li>• Swachh Bharat Mission 2.0 — waste integration</li>
                  <li>• Smart Cities Mission — urban green infrastructure</li>
                  <li>• State forest and horticulture departments — nursery, medicinal cultivation, urban forestry</li>
                </ul>
              </div>
              <p className="text-xs text-charcoal-muted leading-relaxed pt-4 border-t border-rule/80">
                <strong className="text-charcoal font-medium">Partner receives:</strong> verified sequestration data, urban green infrastructure, women&apos;s employment, replicable district model, national reporting documentation.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3.9 PILOT PHASE & THE ASK */}
      <section className="bg-forest-dark text-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-terracotta-tint">
                Pilot Phase &amp; The Ask
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-paper">
                Start with one year. Verify before scaling.
              </h2>
              <p className="text-sm text-paper/80">We are seeking funding for a 1-year pilot:</p>
              <ul className="space-y-2.5 text-sm text-paper/90 leading-relaxed">
                <li>• Carbon footprint audit — 100–200 employees</li>
                <li>• Pilot plantation — 5–10 hectares</li>
                <li>• Baseline carbon stock measurement — full five-pool methodology</li>
                <li>• Women&apos;s enterprise pilot — nursery and processing setup</li>
                <li>• Offset certificates — biannual issuance to participants</li>
              </ul>
            </div>

            <div className="lg:col-span-5 bg-brand-green-900 border border-brand-yellow-400/30 rounded-[4px] p-8 space-y-5">
              <div className="min-h-[120px] flex flex-col justify-between pb-5 border-b border-paper/15">
                <span className="text-xs uppercase tracking-widest text-paper/65">
                  Indicative pilot budget
                </span>
                <span className="font-serif text-3xl sm:text-4xl text-terracotta-tint">
                  ₹85 lakh to ₹1.2 crore
                </span>
              </div>
              <p className="text-sm text-paper/85 leading-relaxed">
                <strong className="text-paper font-medium">The funder&apos;s protection:</strong>{" "}
                If the pilot does not demonstrate measurable 10X efficiency against a conventional baseline, the programme does not proceed to scale-up.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
