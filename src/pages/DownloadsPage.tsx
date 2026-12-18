import React from "react";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { DOWNLOADS } from "@/data/siteData";

export const DownloadsPage: React.FC = () => {
  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="Documents"
        title="Downloads"
        subhead="Company profile, 9-step SOP, BRSR Principle 6 field guide, sample monthly report, and carbon methodology."
        breadcrumbs={[{ label: "Downloads" }]}
      />

      <section className="bg-paper border-b border-rule">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DOWNLOADS.map((doc) => (
              <a
                key={doc.id}
                href={doc.href}
                download={doc.filename}
                className="bg-paper-light border border-rule hover:border-forest rounded-[4px] p-8 flex items-start justify-between gap-6 transition-colors"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-widest text-terracotta">
                    {doc.meta}
                  </span>
                  <h2 className="font-serif text-2xl text-charcoal leading-snug">
                    {doc.title}
                  </h2>
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    {doc.description}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-11 h-11 border border-forest/25 bg-forest-tint text-forest rounded-[3px] shrink-0">
                  <Download className="w-5 h-5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
