import React from "react";
import { Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { Button } from "@/components/ui/button";
import { CARBON_FACTORS, CARBON_MECHANISMS, DOWNLOADS } from "@/data/siteData";
import { CARBON_SUBNAV } from "@/pages/carbon/CarbonOverviewPage";

export const CarbonNeutralisationPage: React.FC = () => {
  const methodologyDoc = DOWNLOADS.find((d) => d.id === "carbon-methodology")!;

  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="Carbon · 10x Neutralisation"
        title="Why 10x, and what it means"
        subhead="Defined, quantified, and defended — not asserted."
        breadcrumbs={[
          { label: "Carbon", to: "/carbon" },
          { label: "10x Neutralisation" },
        ]}
        actions={
          <Button asChild variant="outline">
            <a
              href={methodologyDoc.href}
              download={methodologyDoc.filename}
              className="inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download methodology
            </a>
          </Button>
        }
      />

      <SubNav items={CARBON_SUBNAV} ariaLabel="Carbon sections" />

      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-14">
          <p className="text-base text-charcoal-muted leading-[1.75] max-w-3xl">
            A conventional offset programme plants trees and waits. Sequestration depends entirely on the species&apos; absorption rate and the land available. To neutralise 100 tonnes, you need a fixed, usually large, area of land.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-paper-light border border-rule rounded-[4px] p-7 space-y-2">
              <p className="text-xs font-sans font-semibold uppercase tracking-widest text-terracotta">
                Definition A (Land efficiency)
              </p>
              <p className="font-serif text-xl text-charcoal leading-snug">
                The same land area produces 10x the carbon sequestration of conventional plantation.
              </p>
            </div>
            <div className="bg-paper-light border border-rule rounded-[4px] p-7 space-y-2">
              <p className="text-xs font-sans font-semibold uppercase tracking-widest text-terracotta">
                Definition B (Cost efficiency)
              </p>
              <p className="font-serif text-xl text-charcoal leading-snug">
                The same offset is achieved at one-tenth the land, cost, and time.
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-charcoal-muted">
            Both are achieved through four stacked mechanisms — none of them single-factor, which is why the claim survives audit.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CARBON_MECHANISMS.map((m) => (
              <div
                key={m.code}
                className="bg-paper-light border border-rule rounded-[4px] p-7 space-y-3"
              >
                <p className="text-xs font-sans font-semibold uppercase tracking-widest text-forest">
                  {m.code}
                </p>
                <h2 className="font-serif text-xl text-charcoal">{m.title}</h2>
                <p className="text-sm text-charcoal-muted leading-relaxed">{m.body}</p>
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
              The Calculation, Shown Transparently
            </h2>

            <div className="overflow-x-auto border border-rule rounded-[4px] bg-paper-light">
              <table className="w-full text-left text-sm font-sans">
                <thead className="border-b border-rule bg-paper-dark/60 text-xs uppercase tracking-wider text-charcoal-muted">
                  <tr>
                    <th className="py-3.5 px-5 font-semibold">Factor</th>
                    <th className="py-3.5 px-5 font-semibold">Conventional</th>
                    <th className="py-3.5 px-5 font-semibold">This programme</th>
                    <th className="py-3.5 px-5 font-semibold text-right">Multiplier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {CARBON_FACTORS.map((row) => (
                    <tr key={row.factor}>
                      <td className="py-4 px-5">
                        <span className="text-xs text-charcoal-soft block">{row.factor}</span>
                        <span className="font-medium text-charcoal">{row.title}</span>
                      </td>
                      <td className="py-4 px-5 text-charcoal-muted">{row.conventional}</td>
                      <td className="py-4 px-5 text-charcoal">{row.programme}</td>
                      <td className="py-4 px-5 text-right font-serif text-lg text-terracotta whitespace-nowrap">
                        {row.multiplier}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-forest-tint border border-forest/25 rounded-[4px] p-6 space-y-2">
              <p className="font-serif text-lg text-forest">
                Combined effect: up to 10x offset per hectare and per rupee.
              </p>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                The claim we make: &ldquo;Up to 10x.&rdquo; Not &ldquo;exactly 10x.&rdquo; The multiplier varies by site, species mix, soil, and the client&apos;s existing waste and energy practices. We commit to verifying the multiplier site by site, year by year — and reporting it honestly. That is what makes the claim credible to an auditor or ESG rating agency.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-charcoal-muted">
            Next: Explore urban forests, women-led employment, funding routes, and the 1-year pilot ask.
          </p>
          <Button asChild variant="outline">
            <Link to="/carbon/funding">Funding &amp; Pilot &rarr;</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};
