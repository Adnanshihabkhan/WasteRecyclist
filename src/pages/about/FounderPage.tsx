import React from "react";
import { Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { SubNav } from "@/components/layout/SubNav";
import { Button } from "@/components/ui/button";
import { ABOUT_SUBNAV } from "@/pages/AboutPage";

export const FounderPage: React.FC = () => {
  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        eyebrow="About · Founder"
        title="Md Shahnawaz Khan"
        subhead="Founder and CEO, Waste Recyclist · Lead, Environment and Waste Management Programmes, Naaz Foundation"
        breadcrumbs={[
          { label: "About", to: "/about" },
          { label: "Founder" },
        ]}
      />

      <SubNav items={ABOUT_SUBNAV} ariaLabel="About sections" />

      <section className="border-b border-rule bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <figure className="border border-rule rounded-[4px] overflow-hidden bg-paper-light">
                <img
                  src="/images/team_director.jpg"
                  alt="Md Shahnawaz Khan, Founder and CEO of Waste Recyclist"
                  className="w-full h-[380px] object-cover object-top"
                />
                <figcaption className="p-5 border-t border-rule space-y-1">
                  <div className="font-serif text-xl text-charcoal">
                    Md Shahnawaz Khan
                  </div>
                  <div className="font-serif italic text-sm text-forest">
                    Founder and CEO, Waste Recyclist
                  </div>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-8 space-y-6 text-base text-charcoal-muted leading-[1.75]">
              <p>
                15+ years across social inclusion, waste value chains, worker welfare, and environmental training. B.Tech Automobile Engineering (Rajasthan Technical University, 2010). Former lecturer in IC Engines, Vehicle Dynamics, and Emission Control. Trained over 4,000 waste workers, housekeeping staff, and community members.
              </p>
              <p>
                <strong className="text-charcoal font-medium">Current engagement:</strong>{" "}
                Consultant and Trainer, Plastic-Free Gurugram (OneStage NGO) — 470 waste worker shops engaged, 700 housekeeping staff trained across 25 RWAs, awareness across 25 societies, training in 4 government offices including the Municipal Corporation of Gurugram.
              </p>
              <p>
                <strong className="text-charcoal font-medium">Research:</strong>{" "}
                Carbon Footprint Audit methodology approved by TERI School of Advanced Studies, guided by Dr. Ranjana Ray Chaudhuri.
              </p>

              <div className="pt-4 flex flex-wrap gap-3">
                <Button asChild variant="default">
                  <Link to="/contact">Talk to Shahnawaz</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/about/journey">View Journey &amp; Partners &rarr;</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
