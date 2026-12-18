import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { Button } from "@/components/ui/button";
import { ABOUT_CREDENTIALS } from "@/data/siteData";

export const ABOUT_SUBNAV = [
  { label: "Overview", to: "/about", exact: true },
  { label: "Founder — Md Shahnawaz Khan", to: "/about/founder" },
  { label: "Journey & Partners", to: "/about/journey" },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="About Waste Recyclist"
        title="Fifteen years in the field. One operating system."
        subhead="Circular waste management, workforce formalisation, and carbon accounting built alongside the people who do the work."
        breadcrumbs={[{ label: "About" }]}
      />

      <SubNav items={ABOUT_SUBNAV} ariaLabel="About sections" />

      {/* 5.4 APPROACH & 5.5 CREDENTIALS */}
      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-forest">
              Approach
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
              We do not build programmes in offices.
            </h2>
            <p className="text-base text-charcoal-muted leading-[1.75]">
              Every model we run — the 9-step waste protocol, the Litpik tool, the 10x neutralisation strategy — was designed with the people who use it. Waste workers, housekeeping staff, RWA residents, school students, and municipal officers shaped every component.
            </p>
          </div>

          <div className="lg:col-span-6 bg-paper-light border border-rule rounded-[4px] p-8 space-y-5">
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-forest">
              Credentials
            </p>
            <h3 className="font-serif text-2xl text-charcoal">
              Recognised methodology &amp; compliance
            </h3>
            <ul className="space-y-3 text-sm text-charcoal leading-relaxed">
              {ABOUT_CREDENTIALS.map((cred) => (
                <li key={cred} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-forest mt-2 shrink-0" />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sub-page links */}
      <section className="border-b border-rule bg-paper-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/about/founder"
            className="bg-paper border border-rule hover:border-forest rounded-[4px] p-8 flex flex-col justify-between gap-6 transition-colors"
          >
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                Leadership
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                Founder — Md Shahnawaz Khan
              </h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                15+ years across social inclusion, waste value chains, worker welfare, and environmental training. B.Tech Automobile Engineering (RTU, 2010).
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest underline underline-offset-4">
              Read profile
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/about/journey"
            className="bg-paper border border-rule hover:border-forest rounded-[4px] p-8 flex flex-col justify-between gap-6 transition-colors"
          >
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                Track record
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                Journey &amp; Partners
              </h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                Chronological career timeline plus current and past engagements with OneStage NGO, Saahas, CII, DLF, Coca-Cola, MCD, MCG, and more.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest underline underline-offset-4">
              View timeline
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </section>

      <section className="bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Let&apos;s build a model together.
            </h2>
            <Button asChild size="lg" variant="default">
              <Link to="/contact">Talk to us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
