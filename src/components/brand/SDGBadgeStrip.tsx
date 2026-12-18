import React from "react";
import { SDG_COLOR_MAP, SDG_LIST } from "@/data/siteData";

interface SDGBadgeStripProps {
  sdgs: number[];
  size?: "sm" | "md";
  className?: string;
}

export const SDGBadgeStrip: React.FC<SDGBadgeStripProps> = ({
  sdgs,
  size = "sm",
  className = "",
}) => {
  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 ${className}`}
      aria-label={`Aligned with UN SDGs ${sdgs.join(", ")}`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal-soft mr-0.5">
        SDG
      </span>
      {sdgs.map((num) => {
        const info = SDG_LIST.find((s) => s.number === num);
        const bg = SDG_COLOR_MAP[num] || "#1B4332";
        return (
          <span
            key={num}
            title={info ? `SDG ${num}: ${info.title}` : `SDG ${num}`}
            className={`inline-flex items-center justify-center font-sans font-semibold text-white rounded-[2px] leading-none ${
              size === "md" ? "h-6 min-w-[26px] px-1.5 text-xs" : "h-5 min-w-[22px] px-1 text-[10px]"
            }`}
            style={{ backgroundColor: bg }}
          >
            {num}
          </span>
        );
      })}
    </div>
  );
};
