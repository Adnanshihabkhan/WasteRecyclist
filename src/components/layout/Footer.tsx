import React from "react";
import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { CONTACT_INFO, DOWNLOADS } from "@/data/siteData";

interface FooterProps {
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  return (
    <footer className="bg-forest-dark text-paper border-t border-forest">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Left */}
          <div className="md:col-span-4 space-y-5">
            <Link to="/" aria-label="Waste Recyclist Home">
              <BrandLogo speed="feature" tone="dark" size="lg" />
            </Link>
            <p className="font-serif italic text-base text-paper/85 leading-relaxed max-w-xs">
              {CONTACT_INFO.brandName} — {CONTACT_INFO.tagline}
            </p>
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="text-xs font-sans text-paper/60 underline underline-offset-4 hover:text-paper transition-colors"
              >
                Replay opening sketch
              </button>
            )}
          </div>

          {/* Middle: Quick links · Downloads · SDG mapping */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-paper/60">
                Quick links
              </h3>
              <ul className="space-y-2 text-sm font-sans text-paper/85">
                <li>
                  <Link to="/services" className="hover:text-white underline-offset-4 hover:underline">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/carbon" className="hover:text-white underline-offset-4 hover:underline">
                    Carbon
                  </Link>
                </li>
                <li>
                  <Link to="/impact" className="hover:text-white underline-offset-4 hover:underline">
                    Impact &amp; Reporting
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white underline-offset-4 hover:underline">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white underline-offset-4 hover:underline">
                    Contact
                  </Link>
                </li>
                <li className="pt-1">
                  <Link
                    to="/impact/sdg-mapping"
                    className="text-terracotta-tint underline underline-offset-4 hover:text-white"
                  >
                    SDG mapping
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-paper/60">
                Downloads
              </h3>
              <ul className="space-y-2 text-sm font-sans text-paper/85">
                {DOWNLOADS.slice(0, 4).map((doc) => (
                  <li key={doc.id}>
                    <a
                      href={doc.href}
                      download={doc.filename}
                      className="hover:text-white underline-offset-4 hover:underline leading-snug block"
                    >
                      {doc.title.replace(" (PDF)", "")}
                    </a>
                  </li>
                ))}
                <li className="pt-1">
                  <Link
                    to="/downloads"
                    className="text-terracotta-tint underline underline-offset-4 hover:text-white text-xs"
                  >
                    All downloads &rarr;
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Contact · Office address · MRF address */}
          <div className="md:col-span-4 space-y-5 text-sm font-sans text-paper/85">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-paper/60">
              Contact
            </h3>

            <div className="space-y-1">
              {CONTACT_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                  className="block hover:text-white"
                >
                  {phone}
                </a>
              ))}
              {CONTACT_INFO.emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="block hover:text-white"
                >
                  {email}
                </a>
              ))}
            </div>

            <div className="space-y-1 pt-1">
              <div className="text-[11px] uppercase tracking-wider text-paper/55 font-semibold">
                Office address
              </div>
              <address className="not-italic leading-relaxed text-paper/85">
                {CONTACT_INFO.officeAddress}
              </address>
            </div>

            <div className="space-y-1">
              <div className="text-[11px] uppercase tracking-wider text-paper/55 font-semibold">
                MRF address
              </div>
              <address className="not-italic leading-relaxed text-paper/85">
                {CONTACT_INFO.mrfAddress}
              </address>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-paper/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-paper/65 font-sans">
          <p>
            © Waste Recyclist. Programmes mapped to UN SDGs. Reporting available on request.
          </p>
          <p className="font-serif italic text-paper/60">
            Delhi NCR · South Delhi &amp; Noida
          </p>
        </div>
      </div>
    </footer>
  );
};
