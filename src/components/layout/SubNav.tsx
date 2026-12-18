import React from "react";
import { Link, useLocation } from "@tanstack/react-router";

export interface SubNavItem {
  label: string;
  to: string;
  exact?: boolean;
}

interface SubNavProps {
  items: SubNavItem[];
  ariaLabel?: string;
}

export const SubNav: React.FC<SubNavProps> = ({
  items,
  ariaLabel = "Section navigation",
}) => {
  const location = useLocation();

  const isActive = (item: SubNavItem) => {
    if (item.exact) return location.pathname === item.to;
    return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
  };

  return (
    <div className="border-b border-rule bg-paper sticky top-20 z-30">
      <nav
        aria-label={ariaLabel}
        className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center gap-6 overflow-x-auto whitespace-nowrap"
      >
        {items.map((item) => {
          const active = isActive(item);
          return (
            <Link
              key={item.to}
              to={item.to as "/"}
              className={`py-3.5 text-xs font-sans tracking-wide border-b-2 transition-colors ${
                active
                  ? "border-forest text-forest font-semibold"
                  : "border-transparent text-charcoal-muted hover:text-charcoal hover:border-rule"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};
