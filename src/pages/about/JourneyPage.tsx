import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { ABOUT_JOURNEY, PARTNERS_DATA } from "@/data/siteData";
import { ABOUT_SUBNAV } from "@/pages/AboutPage";

export const JourneyPage: React.FC = () => {
  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="About · Journey & Partners"
        title="Fifteen years of engagements"
        subhead="Government bodies, corporates, NGOs, and academic institutions."
        breadcrumbs={[
          { label: "About", to: "/about" },
          { label: "Journey & Partners" },
        ]}
      />

      <SubNav items={ABOUT_SUBNAV} ariaLabel="About sections" />

      {/* 5.3 JOURNEY */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="max-w-2xl mb-12 space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Journey
            </h2>
          </div>

          <div className="divide-y divide-rule border-t border-b border-rule max-w-4xl">
            {ABOUT_JOURNEY.map((entry, idx) => (
              <div
                key={`${entry.period}-${idx}`}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-3 font-serif text-lg text-terracotta">
                  {entry.period}
                </span>
                <span className="sm:col-span-9 text-sm sm:text-base text-charcoal leading-relaxed">
                  {entry.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1.7 PARTNERS & CLIENTS */}
      <section className="bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Partners &amp; Clients
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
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
    </div>
  );
};
