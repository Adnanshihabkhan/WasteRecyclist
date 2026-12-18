import React from "react";
import { Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { Button } from "@/components/ui/button";
import {
  DISCLOSURE_STANDARDS,
  DOWNLOADS,
  IMPACT_PILLARS,
} from "@/data/siteData";
import { IMPACT_SUBNAV } from "@/pages/impact/ImpactOverviewPage";

export const ReportingMethodologyPage: React.FC = () => {
  const brsrDoc = DOWNLOADS.find((d) => d.id === "brsr-guide")!;

  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="Impact · Reporting & Methodology"
        title="How the numbers are built"
        subhead="Four core pillars translating monthly site operations into BRSR, GRI 306, CDP, and GHG Protocol disclosures."
        breadcrumbs={[
          { label: "Impact", to: "/impact" },
          { label: "Reporting & Methodology" },
        ]}
        actions={
          <Button asChild variant="outline">
            <a
              href={brsrDoc.href}
              download={brsrDoc.filename}
              className="inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              BRSR Principle 6 Field Guide (PDF)
            </a>
          </Button>
        }
      />

      <SubNav items={IMPACT_SUBNAV} ariaLabel="Impact sections" />

      {/* 4.3 FOUR PILLARS */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-forest">
              What every report contains
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Four pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {IMPACT_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="bg-paper-light border border-rule rounded-[4px] p-8 space-y-3"
              >
                <p className="text-xs font-sans font-semibold uppercase tracking-widest text-terracotta">
                  {pillar.num}
                </p>
                <h3 className="font-serif text-2xl text-charcoal">{pillar.title}</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 & 4.6 */}
      <section className="border-b border-rule bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              From report to disclosure
            </h2>
            <div className="divide-y divide-rule border-t border-b border-rule">
              {DISCLOSURE_STANDARDS.map((item) => (
                <div
                  key={item.standard}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-sm"
                >
                  <span className="font-semibold text-charcoal min-w-[170px]">
                    {item.standard}
                  </span>
                  <span className="text-charcoal-muted sm:text-right">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-paper border border-rule rounded-[4px] p-8 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
              Emission factor sources
            </h2>
            <ul className="space-y-2.5 text-sm text-charcoal leading-relaxed">
              <li>• Composting — US EPA</li>
              <li>• Recycling (paper, plastic, metal, glass) — US EPA</li>
              <li>• Paper to tree conversion — industry standard</li>
              <li>• Tree CO2 absorption — peer-reviewed annual rate</li>
            </ul>
            <p className="text-xs text-charcoal-muted leading-relaxed pt-3 border-t border-rule">
              Cross-validation available for: GHG Protocol, TERI-SAS methodology, BRSR, GRI 306, CDP.
            </p>
            <p className="text-xs text-charcoal font-medium">
              Every report is signed by the Founder and CEO and includes the end-recycler trail.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-charcoal-muted">
            Next: See how every Waste Recyclist programme aligns with the UN SDGs.
          </p>
          <Button asChild variant="outline">
            <Link to="/impact/sdg-mapping">UN SDG Mapping &rarr;</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};
