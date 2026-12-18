import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { SDGBadgeStrip } from "@/components/brand/SDGBadgeStrip";
import { Button } from "@/components/ui/button";
import { SERVICE_SECTIONS } from "@/data/siteData";
import { SERVICES_SUBNAV, SERVICE_ICON_MAP } from "@/pages/services/serviceIcons";

export const ServicesOverviewPage: React.FC = () => {
  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="Services"
        title="Eight disciplines. Fifteen dedicated service pages."
        subhead="From doorstep collection and MRF design expertise to TERI-guided carbon audits, workforce training, and school labs."
        breadcrumbs={[{ label: "Services" }]}
        actions={
          <>
            <Button asChild variant="default">
              <Link to="/contact">Partner with us</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/impact">See our impact</Link>
            </Button>
          </>
        }
      />

      <SubNav items={SERVICES_SUBNAV} ariaLabel="Services categories" />

      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICE_SECTIONS.map((section) => {
              const sectionSdgs = Array.from(
                new Set(section.cards.flatMap((c) => c.sdgs))
              ).slice(0, 6);

              return (
                <article
                  key={section.id}
                  className="bg-paper-light border border-rule rounded-[4px] p-8 flex flex-col justify-between gap-7"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-forest">
                        Section {section.code}
                      </span>
                      <span className="text-xs font-sans text-charcoal-soft">
                        {section.cards.length} services
                      </span>
                    </div>

                    <div>
                      <h2 className="font-serif text-3xl text-charcoal leading-tight">
                        {section.heading}
                      </h2>
                      <p className="font-serif italic text-base text-charcoal-muted mt-1.5">
                        {section.subline}
                      </p>
                    </div>

                    <ul className="divide-y divide-rule/70 border-t border-b border-rule/70">
                      {section.cards.map((card) => {
                        const Icon = SERVICE_ICON_MAP[card.icon];
                        return (
                          <li key={card.id}>
                            <Link
                              to="/services/$slug"
                              params={{ slug: card.id }}
                              className="py-3 flex items-center justify-between gap-3 text-sm text-charcoal hover:text-forest transition-colors"
                            >
                              <span className="inline-flex items-center gap-3">
                                {Icon && <Icon className="w-4 h-4 text-forest shrink-0" />}
                                <span className="font-medium">{card.title}</span>
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-charcoal-soft shrink-0" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <SDGBadgeStrip sdgs={sectionSdgs} />
                    <Button asChild size="sm" variant="outline">
                      <Link
                        to={`/services/${section.id}` as "/services"}
                        className="inline-flex items-center gap-1.5"
                      >
                        Open section
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
