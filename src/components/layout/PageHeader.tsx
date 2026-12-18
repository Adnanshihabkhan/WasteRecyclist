import React from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subhead?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subhead,
  breadcrumbs,
  actions,
}) => {
  return (
    <section className="border-b border-rule bg-paper-light">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-sans text-charcoal-soft mb-6"
          >
            <Link to="/" className="hover:text-forest transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={`${crumb.label}-${idx}`}>
                <ChevronRight className="w-3 h-3 text-charcoal-soft/60 shrink-0" />
                {crumb.to ? (
                  <Link
                    to={crumb.to as "/"}
                    className="hover:text-forest transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-charcoal font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="max-w-3xl space-y-5">
          {eyebrow && (
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-forest">
              {eyebrow}
            </p>
          )}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.3rem] leading-[1.08] text-charcoal">
            {title}
          </h1>
          {subhead && (
            <p className="font-serif italic text-lg sm:text-xl text-charcoal-muted leading-relaxed">
              {subhead}
            </p>
          )}
          {actions && <div className="pt-3 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
};
