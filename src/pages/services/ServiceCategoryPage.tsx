import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Recycle } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { SDGBadgeStrip } from "@/components/brand/SDGBadgeStrip";
import { Button } from "@/components/ui/button";
import { SERVICE_SECTIONS } from "@/data/siteData";
import {
  SERVICES_SUBNAV,
  SERVICE_ICON_MAP,
  getRelatedDownload,
} from "@/pages/services/serviceIcons";

interface ServiceCategoryPageProps {
  categoryId: string;
}

export const ServiceCategoryPage: React.FC<ServiceCategoryPageProps> = ({
  categoryId,
}) => {
  const section =
    SERVICE_SECTIONS.find((s) => s.id === categoryId) || SERVICE_SECTIONS[0];
  const relatedDoc = getRelatedDownload(section.id);

  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow={`Services · Section ${section.code}`}
        title={section.heading}
        subhead={section.subline}
        breadcrumbs={[
          { label: "Services", to: "/services" },
          { label: section.heading },
        ]}
        actions={
          <>
            <Button asChild variant="default">
              <Link to="/contact">Partner with us</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={relatedDoc.href} download={relatedDoc.filename}>
                {relatedDoc.title}
              </a>
            </Button>
          </>
        }
      />

      <SubNav items={SERVICES_SUBNAV} ariaLabel="Services categories" />

      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {section.cards.map((card) => {
              const Icon = SERVICE_ICON_MAP[card.icon] || Recycle;
              return (
                <article
                  key={card.id}
                  className="bg-paper-light border border-rule hover:border-forest rounded-[4px] p-8 flex flex-col justify-between gap-7 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <span className="inline-flex items-center justify-center w-10 h-10 border border-forest/25 bg-forest-tint text-forest rounded-[3px]">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-sans text-charcoal-soft">
                        {String(card.number).padStart(2, "0")}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-serif text-2xl text-charcoal leading-snug">
                        <Link
                          to="/services/$slug"
                          params={{ slug: card.id }}
                          className="hover:text-forest transition-colors"
                        >
                          {card.title}
                        </Link>
                      </h2>
                      <p className="font-serif italic text-sm text-terracotta mt-1">
                        {card.subline}
                      </p>
                    </div>

                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      {card.body}
                    </p>

                    <ul className="space-y-2 pt-1 text-sm text-charcoal leading-relaxed">
                      {card.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-forest mt-2 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-rule/80 flex flex-wrap items-center justify-between gap-4">
                    <SDGBadgeStrip sdgs={card.sdgs} />
                    <Link
                      to="/services/$slug"
                      params={{ slug: card.id }}
                      className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-wider text-forest hover:text-forest-dark underline underline-offset-4"
                    >
                      Open page
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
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
