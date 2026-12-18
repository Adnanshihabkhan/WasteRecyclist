import React, { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/button";

interface NavDropdownItem {
  label: string;
  to: string;
  desc?: string;
}

interface NavGroup {
  label: string;
  to: string;
  items?: NavDropdownItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Services",
    to: "/services",
    items: [
      { label: "All Services", to: "/services", desc: "Overview of all 15 programmes" },
      { label: "Circular Waste Systems", to: "/services/circular-waste", desc: "End-to-end, MRF, composting & EPR" },
      { label: "Carbon & Climate", to: "/services/carbon-climate", desc: "Audits, 10x offset & GHG reports" },
      { label: "Workforce, Schools & Universities", to: "/services/training-education", desc: "Training, IEC & Green Ambassadors" },
      { label: "Advisory, Audit & Innovation", to: "/services/advisory-innovation", desc: "Waste audits, Litpik & upcycling" },
    ],
  },
  {
    label: "Carbon",
    to: "/carbon",
    items: [
      { label: "Carbon Overview", to: "/carbon", desc: "Why this programme exists" },
      { label: "Individual & Org Audits", to: "/carbon/audit", desc: "Scope 1, 2, 3 measurement" },
      { label: "10x Neutralisation Strategy", to: "/carbon/neutralisation", desc: "Four mechanisms & calculation" },
      { label: "Funding Routes & Pilot", to: "/carbon/funding", desc: "CSR, climate missions & pilot ask" },
    ],
  },
  {
    label: "Impact",
    to: "/impact",
    items: [
      { label: "Impact Overview", to: "/impact", desc: "Waste data as climate data" },
      { label: "Golden Palms Case Study", to: "/impact/case-study", desc: "March 2026 complete report card" },
      { label: "Reporting & Methodology", to: "/impact/reporting", desc: "BRSR, GRI 306, CDP & factors" },
      { label: "SDG Mapping", to: "/impact/sdg-mapping", desc: "All 10 UN SDGs mapped" },
    ],
  },
  {
    label: "About",
    to: "/about",
    items: [
      { label: "About Overview", to: "/about", desc: "Approach & credentials" },
      { label: "Founder — Md Shahnawaz Khan", to: "/about/founder", desc: "15+ years in the field" },
      { label: "Journey & Partners", to: "/about/journey", desc: "Timeline & partner record" },
    ],
  },
  {
    label: "Contact",
    to: "/contact",
  },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const isActive = (to: string) =>
    location.pathname === to || location.pathname.startsWith(`${to}/`);

  return (
    <header className="sticky top-0 z-50 w-full bg-paper/95 backdrop-blur-sm border-b border-rule">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <Link to="/" aria-label="Waste Recyclist Home" className="shrink-0">
          <BrandLogo speed="nav" tone="light" size="md" />
        </Link>

        {/* Primary Desktop Navigation — exact v3.1 labels with nested page dropdowns */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_GROUPS.map((group) => {
            const active = isActive(group.to);
            const hasItems = Boolean(group.items && group.items.length > 0);
            const isOpen = openDropdown === group.label;

            if (!hasItems) {
              return (
                <Link
                  key={group.to}
                  to={group.to as "/"}
                  className={`text-sm font-sans transition-colors py-1 border-b ${
                    active
                      ? "text-forest border-forest font-medium"
                      : "text-charcoal-muted border-transparent hover:text-charcoal hover:border-rule"
                  }`}
                >
                  {group.label}
                </Link>
              );
            }

            return (
              <div
                key={group.to}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={group.to as "/"}
                  className={`inline-flex items-center gap-1 text-sm font-sans transition-colors py-2 border-b ${
                    active
                      ? "text-forest border-forest font-medium"
                      : "text-charcoal-muted border-transparent hover:text-charcoal hover:border-rule"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span>{group.label}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </Link>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-1 w-72 z-50">
                    <div className="bg-paper-light border border-rule rounded-[4px] py-2 shadow-sm">
                      {group.items!.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to as "/"}
                          className={`block px-4 py-2.5 transition-colors hover:bg-forest-tint/70 ${
                            location.pathname === sub.to ? "bg-forest-tint/50" : ""
                          }`}
                        >
                          <div className="text-sm font-sans font-medium text-charcoal">
                            {sub.label}
                          </div>
                          {sub.desc && (
                            <div className="text-[11px] font-sans text-charcoal-soft mt-0.5">
                              {sub.desc}
                            </div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <Button asChild size="sm" variant="terracotta" className="ml-2">
            <Link to="/contact">Partner with us</Link>
          </Button>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-charcoal border border-rule rounded-[3px] bg-paper-light"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer with expandable sub-pages */}
      {mobileOpen && (
        <div className="md:hidden border-t border-rule bg-paper-light px-5 py-6 max-h-[80vh] overflow-y-auto space-y-1">
          {NAV_GROUPS.map((group) => {
            const hasItems = Boolean(group.items && group.items.length > 0);
            const expanded = mobileExpanded === group.label;

            return (
              <div key={group.to} className="border-b border-rule/60">
                <div className="flex items-center justify-between">
                  <Link
                    to={group.to as "/"}
                    className={`flex-1 py-3 text-base font-serif ${
                      isActive(group.to) ? "text-forest font-medium" : "text-charcoal"
                    }`}
                  >
                    {group.label}
                  </Link>
                  {hasItems && (
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded(expanded ? null : group.label)
                      }
                      aria-label={`Toggle ${group.label} sub-pages`}
                      className="p-2 text-charcoal-muted"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {hasItems && expanded && (
                  <div className="pl-4 pb-3 space-y-2 border-l border-rule ml-1">
                    {group.items!.map((sub) => (
                      <Link
                        key={sub.to}
                        to={sub.to as "/"}
                        className="block py-1 text-sm font-sans text-charcoal-muted hover:text-forest"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-5">
            <Button asChild className="w-full" variant="default">
              <Link to="/contact">Partner with us</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
