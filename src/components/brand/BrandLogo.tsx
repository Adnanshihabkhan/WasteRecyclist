import React from "react";

interface BrandLogoProps {
  /** 'nav' = 25s rotation per turn; 'feature' = 15s rotation per turn (hero/footer) */
  speed?: "nav" | "feature";
  /** 'light' = dark ink on off-white; 'dark' = light ink on forest/charcoal */
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  speed = "nav",
  tone = "light",
  size = "md",
  showWordmark = true,
  className = "",
}) => {
  const iconSizes = {
    sm: 36,
    md: 42,
    lg: 54,
  };
  const dim = iconSizes[size];
  const strokeColor = tone === "dark" ? "#F6F3EC" : "#1B4332";
  const textColor = tone === "dark" ? "#F6F3EC" : "#1F211E";
  const subColor = tone === "dark" ? "rgba(246, 243, 236, 0.72)" : "#4A4E47";
  const rotationClass = speed === "feature" ? "wr-rotate-feature" : "wr-rotate-nav";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className="relative inline-flex items-center justify-center shrink-0"
        style={{ width: dim, height: dim }}
      >
        {/* Rotating recycling arrow ring ONLY */}
        <svg
          width={dim}
          height={dim}
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
          className={`absolute inset-0 ${rotationClass}`}
        >
          {/* Arrow 1 (0° to 100°) */}
          <path
            d="M 50 11 A 39 39 0 0 1 88.4 43.2"
            stroke={strokeColor}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 80.5 38.2 L 88.8 44.2 L 92.6 34.8"
            stroke={strokeColor}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Arrow 2 (120° to 220°) */}
          <path
            d="M 83.8 69.5 A 39 39 0 0 1 36.7 86.7"
            stroke={strokeColor}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 44.8 83.8 L 35.6 86.3 L 40.2 94.6"
            stroke={strokeColor}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Arrow 3 (240° to 340°) */}
          <path
            d="M 16.2 69.5 A 39 39 0 0 1 35.5 13.8"
            stroke={strokeColor}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 27.6 14.5 L 36.6 13.4 L 34.5 22.8"
            stroke={strokeColor}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Static WR letters at center */}
        <span
          className="relative z-10 font-serif font-semibold tracking-tight leading-none"
          style={{
            color: textColor,
            fontSize: size === "lg" ? 16 : size === "sm" ? 11 : 13,
          }}
        >
          WR
        </span>
      </span>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif font-medium tracking-tight ${
              size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg"
            }`}
            style={{ color: textColor }}
          >
            Waste Recyclist
          </span>
          {size === "lg" && (
            <span
              className="font-serif italic text-xs mt-1"
              style={{ color: subColor }}
            >
              Delhi NCR
            </span>
          )}
        </span>
      )}
    </span>
  );
};
