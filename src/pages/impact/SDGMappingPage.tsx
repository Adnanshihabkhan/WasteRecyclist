import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { SDG_LIST, SERVICE_SECTIONS } from "@/data/siteData";
import { IMPACT_SUBNAV } from "@/pages/impact/ImpactOverviewPage";

export const SDGMappingPage: React.FC = () => {
  const allCards = SERVICE_SECTIONS.flatMap((s) => s.cards);

  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="Impact · UN SDGs"
        title="We work under the SDGs — not alongside them"
        subhead="Ten United Nations Sustainable Development Goals mapped directly to Waste Recyclist's fifteen services."
        breadcrumbs={[
          { label: "Impact", to: "/impact" },
          { label: "SDG Mapping" },
        ]}
      />

      <SubNav items={IMPACT_SUBNAV} ariaLabel="Impact sections" />

      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-12">
          <p className="text-base text-charcoal-muted leading-[1.75] max-w-3xl">
            Waste Recyclist does not treat the SDGs as a reporting label. They are our design framework. SDG 11 is where we live. SDG 12 is our method. SDG 13 is our measurable outcome. SDG 8 is our promise to people. SDG 4 is our multiplier. SDG 15 and SDG 3 are the ground we protect. And SDG 17 is how we scale.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SDG_LIST.map((sdg) => {
              const linkedServices = allCards.filter((c) =>
                c.sdgs.includes(sdg.number)
              );

              return (
                <article
                  key={sdg.number}
                  className="bg-paper-light border border-rule rounded-[4px] p-7 flex flex-col justify-between gap-6"
                >
                  <div className="flex items-start gap-5">
                    <div
                      className="w-16 h-16 rounded-[3px] text-white flex flex-col items-center justify-center shrink-0"
                      style={{ backgroundColor: sdg.color }}
                    >
                      <span className="font-serif text-2xl font-medium leading-none">
                        {sdg.number}
                      </span>
                      <span className="text-[8px] font-sans uppercase tracking-widest mt-0.5">
                        SDG
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h2 className="font-serif text-xl text-charcoal leading-snug">
                        {sdg.title}
                      </h2>
                      <p className="text-sm text-charcoal-muted leading-relaxed">
                        {sdg.alignment}
                      </p>
                    </div>
                  </div>

                  {linkedServices.length > 0 && (
                    <div className="pt-4 border-t border-rule/80 space-y-2">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-charcoal-soft">
                        Mapped services
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {linkedServices.map((card) => (
                          <Link
                            key={card.id}
                            to="/services/$slug"
                            params={{ slug: card.id }}
                            className="inline-flex items-center gap-1 text-xs font-sans px-2.5 py-1 bg-paper border border-rule rounded-[2px] text-charcoal hover:border-forest hover:text-forest transition-colors"
                          >
                            <span>{card.title}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
