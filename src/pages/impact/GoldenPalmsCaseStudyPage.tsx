import React from "react";
import { Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { Button } from "@/components/ui/button";
import { CountUpValue } from "@/components/brand/CountUpValue";
import { DOWNLOADS, GOLDEN_PALMS_CASE } from "@/data/siteData";
import { IMPACT_SUBNAV } from "@/pages/impact/ImpactOverviewPage";

export const GoldenPalmsCaseStudyPage: React.FC = () => {
  const sampleReportDoc = DOWNLOADS.find((d) => d.id === "sample-monthly-report")!;

  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="Impact · Case Study"
        title={`${GOLDEN_PALMS_CASE.client} · ${GOLDEN_PALMS_CASE.period}`}
        subhead={`${GOLDEN_PALMS_CASE.location} — A real month. Real numbers.`}
        breadcrumbs={[
          { label: "Impact", to: "/impact" },
          { label: "Golden Palms Case Study" },
        ]}
        actions={
          <Button asChild size="lg" variant="default">
            <a
              href={sampleReportDoc.href}
              download={sampleReportDoc.filename}
              className="inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download the March 2026 report (PDF)
            </a>
          </Button>
        }
      />

      <SubNav items={IMPACT_SUBNAV} ariaLabel="Impact sections" />

      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-12">
          {/* Headline Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {GOLDEN_PALMS_CASE.headlineTiles.map((tile) => (
              <div
                key={tile.label}
                className="bg-paper-light border border-rule rounded-[4px] p-7 min-h-[140px] flex flex-col justify-between gap-3"
              >
                <div className="font-serif text-3xl sm:text-4xl text-terracotta leading-none">
                  <CountUpValue
                    target={tile.countTarget}
                    suffix={tile.suffix}
                    fallback={tile.value}
                  />
                </div>
                <div>
                  <div className="text-sm font-medium text-charcoal">{tile.label}</div>
                  <div className="text-xs text-charcoal-soft mt-0.5">{tile.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-paper-light border border-rule rounded-[4px] p-7 space-y-4">
              <h2 className="font-serif text-xl text-charcoal pb-2 border-b border-rule">
                The Raw Input
              </h2>
              <dl className="space-y-3 text-sm">
                {GOLDEN_PALMS_CASE.rawInput.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4">
                    <dt className="text-charcoal-muted">{row.label}</dt>
                    <dd className="font-medium text-charcoal whitespace-nowrap">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-paper-light border border-rule rounded-[4px] p-7 space-y-4">
              <h2 className="font-serif text-xl text-charcoal pb-2 border-b border-rule">
                What the Climate Avoided
              </h2>
              <dl className="space-y-3 text-sm">
                {GOLDEN_PALMS_CASE.climateAvoided.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4">
                    <dt className="text-charcoal-muted">{row.label}</dt>
                    <dd className="font-medium text-forest whitespace-nowrap">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-charcoal-soft pt-2 border-t border-rule/80">
                Equivalent to the CO2 absorbed by 178 trees over a full year.
              </p>
            </div>

            <div className="bg-paper-light border border-rule rounded-[4px] p-7 space-y-4">
              <h2 className="font-serif text-xl text-charcoal pb-2 border-b border-rule">
                What the Trees Gained
              </h2>
              <div className="space-y-4 text-sm text-charcoal leading-relaxed">
                <p>
                  <strong className="font-serif text-xl text-terracotta block">
                    11 standing trees
                  </strong>
                  642 kg of paper recovered — 11 standing trees not cut.
                </p>
                <p>
                  <strong className="font-serif text-xl text-forest block">
                    178 equivalent trees
                  </strong>
                  178 equivalent trees not needed to absorb the CO2 avoided.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-paper-light border border-rule rounded-[4px] overflow-hidden">
            <div className="px-6 py-4 border-b border-rule bg-paper-dark/50 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-2xl text-charcoal">
                The Complete Report Card
              </h2>
              <span className="text-xs font-sans uppercase tracking-wider text-charcoal-soft">
                March 2026
              </span>
            </div>
            <div className="divide-y divide-rule">
              {GOLDEN_PALMS_CASE.reportCard.map((row) => (
                <div
                  key={row.label}
                  className={`px-6 py-3.5 flex items-center justify-between gap-4 text-sm ${
                    row.highlight ? "bg-forest-tint/70 font-medium" : ""
                  }`}
                >
                  <span className={row.highlight ? "text-charcoal" : "text-charcoal-muted"}>
                    {row.label}
                  </span>
                  <span
                    className={`whitespace-nowrap ${
                      row.highlight
                        ? "font-serif text-lg text-terracotta"
                        : "text-charcoal font-medium"
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="p-6 border-t border-rule flex flex-wrap items-center justify-between gap-4 bg-paper">
              <p className="text-xs text-charcoal-soft">
                Every report is signed by the Founder and CEO and includes the end-recycler trail.
              </p>
              <Button asChild variant="default">
                <a
                  href={sampleReportDoc.href}
                  download={sampleReportDoc.filename}
                  className="inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download the March 2026 report (PDF)
                </a>
              </Button>
            </div>
          </div>

          <figure className="border border-rule rounded-[4px] overflow-hidden bg-paper-light">
            <img
              src="/images/mrf_baling.jpg"
              alt="Recovered dry waste baled and weighed for authorised recycling dispatch"
              className="w-full h-72 object-cover"
            />
            <figcaption className="p-4 text-xs text-charcoal-muted border-t border-rule">
              Dry waste recovered, weighed, and routed to authorised recyclers with documented dispatch records.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-charcoal-muted">
            Next: Review the disclosure frameworks and emission factor sources behind these figures.
          </p>
          <Button asChild variant="outline">
            <Link to="/impact/reporting">Reporting &amp; Methodology &rarr;</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};
