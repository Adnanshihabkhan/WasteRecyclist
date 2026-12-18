import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Download, FileSpreadsheet, Globe2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { Button } from "@/components/ui/button";
import { DOWNLOADS } from "@/data/siteData";

export const IMPACT_SUBNAV = [
  { label: "Overview", to: "/impact", exact: true },
  { label: "Golden Palms Case Study", to: "/impact/case-study" },
  { label: "Reporting & Methodology", to: "/impact/reporting" },
  { label: "SDG Mapping", to: "/impact/sdg-mapping" },
];

export const ImpactOverviewPage: React.FC = () => {
  const sampleReportDoc = DOWNLOADS.find((d) => d.id === "sample-monthly-report")!;
  const methodologyDoc = DOWNLOADS.find((d) => d.id === "carbon-methodology")!;

  const subpages = [
    {
      icon: BarChart3,
      title: "The Golden Palms Case Study",
      subline: "Patparganj, Delhi · March 2026",
      body: "Full raw input, 92% landfill diversion, 3,881 kg CO2e avoided, 11 standing trees saved, and the complete signed report card.",
      to: "/impact/case-study",
    },
    {
      icon: FileSpreadsheet,
      title: "Reporting & Methodology",
      subline: "From monthly record to ESG disclosure.",
      body: "The four report pillars, alignment to BRSR Principle 6, GRI 306, CDP, GHG Protocol Scope 3, CSR Schedule VII, and US EPA emission factor sources.",
      to: "/impact/reporting",
    },
    {
      icon: Globe2,
      title: "UN SDG Mapping",
      subline: "Ten goals embedded in design.",
      body: "Detailed alignment of Waste Recyclist programmes across SDGs 3, 4, 5, 6, 8, 11, 12, 13, 15, and 17 with links to each service page.",
      to: "/impact/sdg-mapping",
    },
  ];

  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="Impact & Reporting"
        title="Your waste has a carbon number. We hand it to you every month."
        subhead="We don't send invoices. We send climate records — quantified, verifiable, and ready for your ESG filing."
        breadcrumbs={[{ label: "Impact" }]}
        actions={
          <>
            <Button asChild size="lg" variant="default">
              <a
                href={sampleReportDoc.href}
                download={sampleReportDoc.filename}
                className="inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Request a sample report
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={methodologyDoc.href} download={methodologyDoc.filename}>
                Download methodology
              </a>
            </Button>
          </>
        }
      />

      <SubNav items={IMPACT_SUBNAV} ariaLabel="Impact sections" />

      {/* 4.2 OPENING */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
                Waste data is climate data.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base text-charcoal-muted leading-[1.75]">
              <p>
                Most organisations do not know what their waste actually costs the planet. A monthly tonnage figure from a contractor is not data. It is a receipt.
              </p>
              <p>
                At Waste Recyclist, we treat every kilogram of waste as a measurable emissions event. Food waste that would have released methane. Paper that would have been pulped from a standing tree. Plastic that would have been manufactured from crude. Each has a carbon consequence. Each consequence can be measured, avoided, and reported.
              </p>
              <p className="font-serif italic text-xl sm:text-2xl text-forest pt-1">
                Not a promise. A monthly disclosure framework.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Sub-Pages */}
      <section className="border-b border-rule bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Explore our impact records
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subpages.map((p) => {
              const Icon = p.icon;
              return (
                <Link
                  key={p.to}
                  to={p.to as "/impact"}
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
                    Open page
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4.7 CLOSING CTA */}
      <section className="bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="max-w-2xl space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
              Your next waste month could produce a climate record.
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              We will run one month of operations and hand you the report. If the numbers are not worth filing, you have lost nothing but a month of comparison.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="default">
                <a href={sampleReportDoc.href} download={sampleReportDoc.filename}>
                  Request a sample report
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contact">Book a walkthrough</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
