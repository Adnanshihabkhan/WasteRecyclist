import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Download, Recycle } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { SDGBadgeStrip } from "@/components/brand/SDGBadgeStrip";
import { Button } from "@/components/ui/button";
import { SDG_LIST, SERVICE_SECTIONS } from "@/data/siteData";
import {
  SERVICES_SUBNAV,
  SERVICE_ICON_MAP,
  SERVICE_MEDIA_MAP,
  getEnquiryOptionForCategory,
  getRelatedDownload,
} from "@/pages/services/serviceIcons";

interface ServiceDetailPageProps {
  slug: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug }) => {
  const flat = SERVICE_SECTIONS.flatMap((section) =>
    section.cards.map((card) => ({ section, card }))
  );

  const currentIdx = flat.findIndex((item) => item.card.id === slug);
  const current = currentIdx >= 0 ? flat[currentIdx] : null;

  if (!current) {
    return (
      <div className="bg-paper text-charcoal">
        <PageHeader
          eyebrow="Services"
          title="Service page not found"
          subhead="Browse all four disciplines and fifteen field-tested programmes."
          breadcrumbs={[{ label: "Services", to: "/services" }, { label: "Not found" }]}
          actions={
            <Button asChild variant="default">
              <Link to="/services">View all services</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const { section, card } = current;
  const Icon = SERVICE_ICON_MAP[card.icon] || Recycle;
  const media = SERVICE_MEDIA_MAP[card.id];
  const enquiryOption = getEnquiryOptionForCategory(section.id, card.id);
  const relatedDoc = getRelatedDownload(section.id);
  const prevItem = currentIdx > 0 ? flat[currentIdx - 1] : null;
  const nextItem = currentIdx < flat.length - 1 ? flat[currentIdx + 1] : null;
  const alignedSdgs = SDG_LIST.filter((s) => card.sdgs.includes(s.number));

  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow={`${section.heading} · Service ${String(card.number).padStart(2, "0")}`}
        title={card.title}
        subhead={card.subline}
        breadcrumbs={[
          { label: "Services", to: "/services" },
          { label: section.heading, to: `/services/${section.id}` },
          { label: card.title },
        ]}
        actions={
          <>
            <Button asChild variant="default">
              <Link to="/contact" search={{ service: enquiryOption }}>
                Enquire about {card.title}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a
                href={relatedDoc.href}
                download={relatedDoc.filename}
                className="inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                {relatedDoc.title}
              </a>
            </Button>
          </>
        }
      />

      <SubNav items={SERVICES_SUBNAV} ariaLabel="Services categories" />

      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Main copy */}
            <div className="lg:col-span-7 space-y-8">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center justify-center w-12 h-12 border border-forest/25 bg-forest-tint text-forest rounded-[3px]">
                  <Icon className="w-6 h-6" />
                </span>
                <div>
                  <p className="text-xs font-sans font-semibold uppercase tracking-widest text-terracotta">
                    Programme overview
                  </p>
                  <p className="font-serif italic text-base text-charcoal-muted">
                    {section.heading}
                  </p>
                </div>
              </div>

              <p className="text-base sm:text-lg text-charcoal leading-[1.75]">
                {card.body}
              </p>

              <div className="bg-paper-light border border-rule rounded-[4px] p-8 space-y-4">
                <h2 className="font-serif text-2xl text-charcoal">
                  Key components &amp; deliverables
                </h2>
                <ul className="space-y-3 text-sm sm:text-base text-charcoal leading-relaxed">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-forest mt-2.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {media && (
                <figure className="border border-rule rounded-[4px] overflow-hidden bg-paper-light">
                  <img
                    src={media.src}
                    alt={media.alt}
                    className="w-full h-80 object-cover"
                  />
                  <figcaption className="p-4 text-xs text-charcoal-muted border-t border-rule">
                    {media.caption}
                  </figcaption>
                </figure>
              )}

              {/* Contextual link to Carbon / Impact deep-dives */}
              {(card.id === "carbon-audit" || card.id === "10x-neutralisation") && (
                <div className="bg-forest-tint border border-forest/25 rounded-[4px] p-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm text-charcoal">
                    Review the full TERI-guided methodology, four stacked mechanisms, and transparent calculation.
                  </p>
                  <Button asChild size="sm" variant="default">
                    <Link to="/carbon/neutralisation">Open Carbon Neutralisation page</Link>
                  </Button>
                </div>
              )}

              {card.id === "monthly-reporting" && (
                <div className="bg-forest-tint border border-forest/25 rounded-[4px] p-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm text-charcoal">
                    Inspect a full real-month report card from The Golden Palms Hotel &amp; Spa (March 2026).
                  </p>
                  <Button asChild size="sm" variant="default">
                    <Link to="/impact/case-study">Open March 2026 Case Study</Link>
                  </Button>
                </div>
              )}
            </div>

            {/* Right sidebar: SDG alignment + Contact card */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-paper-light border border-rule rounded-[4px] p-7 space-y-5">
                <div className="space-y-2 pb-4 border-b border-rule">
                  <h2 className="font-serif text-2xl text-charcoal">
                    UN SDG Alignment
                  </h2>
                  <SDGBadgeStrip sdgs={card.sdgs} size="md" />
                </div>

                <ul className="space-y-4">
                  {alignedSdgs.map((sdg) => (
                    <li key={sdg.number} className="space-y-1">
                      <div className="text-sm font-semibold text-charcoal">
                        SDG {sdg.number} — {sdg.title}
                      </div>
                      <p className="text-xs text-charcoal-muted leading-relaxed">
                        {sdg.alignment}
                      </p>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/impact/sdg-mapping"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest underline underline-offset-4 pt-2"
                >
                  Full SDG mapping
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="bg-forest-dark text-paper rounded-[4px] p-7 space-y-4">
                <h3 className="font-serif text-2xl text-paper">
                  Start this programme
                </h3>
                <p className="text-sm text-paper/80 leading-relaxed">
                  Share your site details, headcount, or target timeline and our team will respond with a tailored plan.
                </p>
                <Button asChild variant="terracotta" className="w-full">
                  <Link to="/contact" search={{ service: enquiryOption }}>
                    Request proposal
                  </Link>
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Previous / Next Service navigation */}
      <section className="bg-paper-light border-b border-rule">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          {prevItem ? (
            <Link
              to="/services/$slug"
              params={{ slug: prevItem.card.id }}
              className="group space-y-1"
            >
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-charcoal-soft">
                <ArrowLeft className="w-3.5 h-3.5" />
                Previous service
              </span>
              <div className="font-serif text-xl text-charcoal group-hover:text-forest transition-colors">
                {prevItem.card.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextItem ? (
            <Link
              to="/services/$slug"
              params={{ slug: nextItem.card.id }}
              className="group space-y-1 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-charcoal-soft">
                Next service
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <div className="font-serif text-xl text-charcoal group-hover:text-forest transition-colors">
                {nextItem.card.title}
              </div>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>
    </div>
  );
};
