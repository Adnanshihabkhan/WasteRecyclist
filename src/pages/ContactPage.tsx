import React from "react";
import { Link, useSearch } from "@tanstack/react-router";
import { Download, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EnquiryForm } from "@/components/home/EnquiryForm";
import { CONTACT_INFO, DOWNLOADS } from "@/data/siteData";
import { ENQUIRY_SERVICE_OPTIONS, EnquiryServiceOption } from "@/lib/enquiryService";

export const ContactPage: React.FC = () => {
  const search = useSearch({ strict: false }) as { service?: string };
  const initialService: EnquiryServiceOption =
    search?.service && ENQUIRY_SERVICE_OPTIONS.includes(search.service as EnquiryServiceOption)
      ? (search.service as EnquiryServiceOption)
      : "Waste Management";

  const contactDownloads = DOWNLOADS.slice(0, 4);

  return (
    <div className="bg-paper text-charcoal">
      {/* 6.1 HERO */}
      <PageHeader
        eyebrow="Contact"
        title="Let's build a model together."
        subhead="Reach our South Delhi office or Noida operational site to discuss waste management, carbon footprint audits, training, or school programmes."
        breadcrumbs={[{ label: "Contact" }]}
      />

      {/* 6.2 ENQUIRY FORM & 6.3 CONTACT DETAILS */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <EnquiryForm initialService={initialService} key={initialService} />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-paper-light border border-rule rounded-[4px] p-8 space-y-6">
                <h2 className="font-serif text-2xl text-charcoal pb-3 border-b border-rule">
                  Contact Details
                </h2>

                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-forest mt-1 shrink-0" />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-soft">
                        Office
                      </p>
                      <address className="not-italic text-charcoal leading-relaxed">
                        {CONTACT_INFO.officeAddress}
                      </address>
                      <a
                        href={CONTACT_INFO.officeMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-forest underline underline-offset-4"
                      >
                        Open map
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm pt-4 border-t border-rule/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-terracotta mt-1 shrink-0" />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-soft">
                        MRF
                      </p>
                      <address className="not-italic text-charcoal leading-relaxed">
                        {CONTACT_INFO.mrfAddress}
                      </address>
                      <p className="text-xs font-serif italic text-charcoal-muted">
                        Note: Our 10,000 sq ft Noida MRF is now closed; operational expertise remains available for design and advisory.
                      </p>
                      <a
                        href={CONTACT_INFO.mrfMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-forest underline underline-offset-4"
                      >
                        Open map
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm pt-4 border-t border-rule/80">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-forest mt-1 shrink-0" />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-soft">
                        Phone
                      </p>
                      <div className="flex flex-col gap-1">
                        {CONTACT_INFO.phones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                            className="text-charcoal hover:text-forest font-medium"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm pt-4 border-t border-rule/80">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-forest mt-1 shrink-0" />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-soft">
                        Email
                      </p>
                      <div className="flex flex-col gap-1">
                        {CONTACT_INFO.emails.map((email) => (
                          <a
                            key={email}
                            href={`mailto:${email}`}
                            className="text-charcoal hover:text-forest break-all"
                          >
                            {email}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-rule rounded-[4px] overflow-hidden bg-paper-light">
                <iframe
                  title="Waste Recyclist Noida MRF location"
                  src={CONTACT_INFO.mapsEmbedUrl}
                  width="100%"
                  height="240"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale contrast-105"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 6.4 DOWNLOADS */}
      <section className="bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-forest">
                Documents
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Downloads
              </h2>
            </div>
            <Link
              to="/downloads"
              className="text-sm font-medium text-forest underline underline-offset-4"
            >
              Open full downloads page &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contactDownloads.map((doc) => (
              <a
                key={doc.id}
                href={doc.href}
                download={doc.filename}
                className="bg-paper border border-rule hover:border-forest rounded-[4px] p-7 flex items-start justify-between gap-6 transition-colors"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-widest text-terracotta">
                    {doc.meta}
                  </span>
                  <h3 className="font-serif text-xl text-charcoal leading-snug">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-charcoal-muted leading-relaxed">
                    {doc.description}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-10 h-10 border border-forest/25 bg-forest-tint text-forest rounded-[3px] shrink-0">
                  <Download className="w-4 h-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
