import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, Gauge, Landmark, Trees } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { Button } from "@/components/ui/button";
import { DOWNLOADS } from "@/data/siteData";

export const CARBON_SUBNAV = [
  { label: "Overview", to: "/carbon", exact: true },
  { label: "Individual & Org Audits", to: "/carbon/audit" },
  { label: "10x Neutralisation", to: "/carbon/neutralisation" },
  { label: "Funding & Pilot", to: "/carbon/funding" },
];

export const CarbonOverviewPage: React.FC = () => {
  const methodologyDoc = DOWNLOADS.find((d) => d.id === "carbon-methodology")!;

  const subpages = [
    {
      icon: Gauge,
      title: "Individual & Organisational Audits",
      subline: "Every source. Every scope.",
      body: "14-month TERI-SAS guided individual pilot (2.0–3.5 tCO2e/year) and GHG Protocol Scope 1, 2, 3 organisational footprinting with six formal deliverables.",
      to: "/carbon/audit",
    },
    {
      icon: Trees,
      title: "10x Neutralisation Strategy",
      subline: "Defined, quantified, and defended — not asserted.",
      body: "Four stacked mechanisms, IPCC five-pool biomass accounting, transparent factor-by-factor calculation, and an honest 'Up to 10x' verification commitment.",
      to: "/carbon/neutralisation",
    },
    {
      icon: Landmark,
      title: "Urban Forests, Funding & Pilot",
      subline: "Carbon is the outcome. Employment is the method.",
      body: "Women-led urban forestry (60%+ participation target), Route A Corporate CSR, Route B Government Climate Funding, and the 1-year pilot ask (₹85 lakh–₹1.2 crore).",
      to: "/carbon/funding",
    },
  ];

  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="Carbon Footprint & 10x Neutralisation"
        title="Your footprint is measurable. Your offset can be ten times what you think."
        subhead="TERI-guided carbon audit with a neutralisation model delivering up to 10x the offset potential of conventional plantation — measured to IPCC standards, verified annually."
        breadcrumbs={[{ label: "Carbon" }]}
        actions={
          <>
            <Button asChild size="lg" variant="default">
              <Link to="/contact" search={{ service: "Carbon Footprint" }}>
                Request a footprint audit
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={methodologyDoc.href}
                download={methodologyDoc.filename}
                className="inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download methodology
              </a>
            </Button>
          </>
        }
      />

      <SubNav items={CARBON_SUBNAV} ariaLabel="Carbon sections" />

      {/* 3.2 THE PROBLEM */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
                Why this programme exists
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base text-charcoal-muted leading-[1.75]">
              <p>
                Corporate climate pledges have no credible domestic offset pathway. Companies either purchase unverifiable credits from distant projects, or delay the pledge indefinitely. There is no Indian model that is measurable, locally rooted, socially productive, and auditable to IPCC standards.
              </p>
              <p className="font-serif italic text-2xl text-forest pt-1">
                This is that model.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Sub-Pages Grid */}
      <section className="border-b border-rule bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-forest">
              Explore the programme
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Dedicated sections
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subpages.map((p) => {
              const Icon = p.icon;
              return (
                <Link
                  key={p.to}
                  to={p.to as "/carbon"}
                  className="bg-paper border border-rule hover:border-forest rounded-[4px] p-8 flex flex-col justify-between gap-6 transition-colors"
                >
                  <div className="space-y-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 border border-forest/25 bg-forest-tint text-forest rounded-[3px]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl text-charcoal leading-snug">
                        {p.title}
                      </h3>
                      <p className="font-serif italic text-sm text-terracotta mt-1">
                        {p.subline}
                      </p>
                    </div>
                    <p className="text-sm text-charcoal-muted leading-relaxed">{p.body}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest underline underline-offset-4">
                    Read section
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.10 CLOSING CTA */}
      <section className="bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-8">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
              Your next fiscal year could start with a verified footprint.
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              We will run the audit, plant the first hectare, measure the first tonne — and show you the 10x multiplier on your own land, not a case study.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="default">
                <Link to="/contact" search={{ service: "Carbon Footprint" }}>
                  Request a footprint audit
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contact" search={{ service: "Carbon Footprint" }}>
                  Book a 20-minute walkthrough
                </Link>
              </Button>
            </div>
          </div>

          <p className="pt-6 border-t border-rule text-xs text-charcoal-soft max-w-2xl leading-relaxed">
            <strong className="text-charcoal font-medium">Methodology guidance:</strong>{" "}
            Research guidance by Dr. Ranjana Ray Chaudhuri, PhD, Associate Professor and Head, Department of Regional Water Studies, TERI School of Advanced Studies, New Delhi.
          </p>
        </div>
      </section>
    </div>
  );
};
