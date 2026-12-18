import React from "react";
import { Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { SDGBadgeStrip } from "@/components/brand/SDGBadgeStrip";
import { Button } from "@/components/ui/button";
import { CARBON_DELIVERABLES } from "@/data/siteData";
import { CARBON_SUBNAV } from "@/pages/carbon/CarbonOverviewPage";

export const CarbonAuditPage: React.FC = () => {
  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="Carbon · The Audit"
        title="Every source. Every scope."
        subhead="Individual footprints piloted under TERI-SAS guidance and organisational Scope 1, 2, and 3 inventories aligned with the GHG Protocol."
        breadcrumbs={[
          { label: "Carbon", to: "/carbon" },
          { label: "Individual & Org Audits" },
        ]}
        actions={
          <Button asChild variant="default">
            <Link to="/contact" search={{ service: "Carbon Footprint" }}>
              Request a footprint audit
            </Link>
          </Button>
        }
      />

      <SubNav items={CARBON_SUBNAV} ariaLabel="Carbon sections" />

      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Individual Footprint */}
            <article className="bg-paper-light border border-rule rounded-[4px] p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <h2 className="font-serif text-2xl text-charcoal">
                    Individual Footprint
                  </h2>
                  <p className="font-serif italic text-sm text-terracotta mt-1">
                    Conducted over a 14-month pilot under TERI-SAS guidance.
                  </p>
                </div>
                <ul className="space-y-2.5 text-sm text-charcoal leading-relaxed">
                  <li>• Transportation — personal vehicles, public transport, air travel</li>
                  <li>• Energy — household and office electricity</li>
                  <li>• Waste — biodegradable, non-biodegradable, hazardous</li>
                  <li>• Water — consumption and wastewater treatment</li>
                  <li>• Food — lifecycle emissions of common food items</li>
                </ul>
                <p className="text-xs text-charcoal-muted leading-relaxed pt-3 border-t border-rule/80">
                  <strong className="text-charcoal font-medium">Tools:</strong> ARAI, CPCB, and IPCC emission factors. Daily monitoring sheets, monthly utility bills, waste audit data.
                </p>
                <p className="text-sm font-medium text-charcoal">
                  Typical output:{" "}
                  <span className="text-terracotta font-serif text-lg">2.0–3.5 tCO2e</span>{" "}
                  per individual per year, with reduction recommendations.
                </p>
              </div>
              <SDGBadgeStrip sdgs={[13, 12, 17]} />
            </article>

            {/* Organisational Footprint */}
            <article className="bg-paper-light border border-rule rounded-[4px] p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <h2 className="font-serif text-2xl text-charcoal">
                    Organisational Footprint
                  </h2>
                  <p className="font-serif italic text-sm text-terracotta mt-1">
                    Scope 1, 2, and 3 measurement following GHG Protocol Corporate Standard.
                  </p>
                </div>
                <ul className="space-y-2.5 text-sm text-charcoal leading-relaxed">
                  <li>• Scope 1 — direct emissions (fuel, fleet, on-site combustion)</li>
                  <li>• Scope 2 — purchased electricity</li>
                  <li>• Scope 3 — waste, water, travel, procurement, and supply chain</li>
                </ul>
                <p className="text-sm text-charcoal-muted leading-relaxed pt-3 border-t border-rule/80">
                  <strong className="text-charcoal font-medium">Output:</strong> Total tCO2e, intensity ratios, and BRSR Principle 6-compatible disclosure format.
                </p>
              </div>
              <SDGBadgeStrip sdgs={[13, 12, 17]} />
            </article>
          </div>
        </div>
      </section>

      {/* 3.5 DELIVERABLES */}
      <section className="border-b border-rule bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="max-w-2xl mb-10 space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              What you receive
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-rule border border-rule">
            {CARBON_DELIVERABLES.map((item, idx) => (
              <div
                key={item}
                className="bg-paper-light p-7 min-h-[120px] flex flex-col justify-between gap-4"
              >
                <span className="font-serif text-2xl text-terracotta">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm text-charcoal leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-charcoal-muted">
            Next: See how residual emissions are neutralised with up to 10x efficiency.
          </p>
          <Button asChild variant="outline">
            <Link to="/carbon/neutralisation">10x Neutralisation Strategy &rarr;</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};
