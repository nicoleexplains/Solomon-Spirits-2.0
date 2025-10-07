import React from 'react';

interface SpiritSigilProps {
  spiritKey: string;
  className?: string;
}

export const SpiritSigil: React.FC<SpiritSigilProps> = ({ spiritKey, className }) => {
  const commonProps = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: className || "w-16 h-16",
  };

  switch (spiritKey) {
    case 'vassago':
      return (
        <svg {...commonProps}>
          <circle cx="32" cy="32" r="28" />
          <path d="M32 4 L32 60" />
          <path d="M4 32 L60 32" />
          <path d="M18 18 L46 46" />
          <path d="M18 46 L46 18" />
          <circle cx="32" cy="18" r="4" />
          <circle cx="32" cy="46" r="4" />
        </svg>
      );
    case 'bael':
      return (
        <svg {...commonProps}>
            <circle cx="32" cy="32" r="28" />
            <path d="M32,4 L32,60 M4,32 L60,32" />
            <path d="M32 14 A 18 18 0 0 1 14 32" />
            <path d="M32 14 A 18 18 0 0 0 50 32" />
            <path d="M14 32 L23 41" />
            <path d="M50 32 L41 41" />
        </svg>
      );
    case 'agares':
      return (
        <svg {...commonProps}>
          <circle cx="32" cy="32" r="28" />
          <path d="M4 32 L60 32" />
          <path d="M32 4 V 24" />
          <path d="M32 40 V 60" />
          <path d="M22 14 L42 14" />
          <path d="M32 14 L32 24" />
          <path d="M22 50 L42 50" />
          <path d="M32 50 L32 40" />
        </svg>
      );
    case 'paimon':
        return (
            <svg {...commonProps}>
                <circle cx="32" cy="32" r="28"/>
                <path d="M 32,4 V 22"/>
                <path d="M 12,12 L 22,22"/>
                <path d="M 52,12 L 42,22"/>
                <path d="M 32,60 A 20 20 0 0 0 12 40"/>
                <path d="M 32,60 A 20 20 0 0 1 52 40"/>
                <path d="M 22,50 L 42,50"/>
            </svg>
        );
    case 'marbas':
        return (
            <svg {...commonProps}>
                <circle cx="32" cy="32" r="28"/>
                <path d="M32 4 L32 60"/>
                <path d="M32 12 C 16 12 10 40 10 40"/>
                <path d="M32 12 C 48 12 54 40 54 40"/>
                <circle cx="10" cy="40" r="4"/>
                <circle cx="54" cy="40" r="4"/>
            </svg>
        );
    case 'amon':
        return (
            <svg {...commonProps}>
                <circle cx="32" cy="32" r="28"/>
                <path d="M32 4 L32 40"/>
                <path d="M32 40 L 16 60"/>
                <path d="M32 40 L 48 60"/>
                <path d="M20 22 L44 22"/>
                <circle cx="20" cy="22" r="4"/>
                <circle cx="44" cy="22" r="4"/>
            </svg>
        );
    case 'barbatos':
        return (
            <svg {...commonProps}>
                <circle cx="32" cy="32" r="28"/>
                <path d="M32 4 L32 60"/>
                <path d="M12 32 L52 32"/>
                <circle cx="20" cy="32" r="3"/>
                <circle cx="44" cy="32" r="3"/>
                <path d="M32 60 C 20 60 20 40 20 40"/>
                <path d="M32 60 C 44 60 44 40 44 40"/>
            </svg>
        );
    case 'buer':
        return (
            <svg {...commonProps}>
                <circle cx="32" cy="32" r="28"/>
                <circle cx="32" cy="32" r="6"/>
                <g transform="translate(32,32)">
                    <path d="M0 -6 C 10 0 16 -18 24 -18" />
                    <path d="M0 -6 C 10 0 16 -18 24 -18" transform="rotate(72)" />
                    <path d="M0 -6 C 10 0 16 -18 24 -18" transform="rotate(144)" />
                    <path d="M0 -6 C 10 0 16 -18 24 -18" transform="rotate(216)" />
                    <path d="M0 -6 C 10 0 16 -18 24 -18" transform="rotate(288)" />
                </g>
            </svg>
        );
    case 'gamigin':
        return (
            <svg {...commonProps}>
                <circle cx="32" cy="32" r="28"/>
                <path d="M32 4 L32 60"/>
                <path d="M4 32 L60 32"/>
                <circle cx="24" cy="12" r="3"/>
                <circle cx="40" cy="12" r="3"/>
            </svg>
        );
    case 'valefor':
        return (
            <svg {...commonProps}>
                <circle cx="32" cy="32" r="28"/>
                <path d="M32 4 L32 24"/>
                <path d="M32 24 L16 32 L32 40 L48 32 L32 24"/>
                <path d="M16 32 L16 52"/>
                <path d="M48 32 L48 52"/>
                <path d="M16 52 L32 60 L48 52"/>
            </svg>
        );
    case 'sitri':
        return (
            <svg {...commonProps}>
                <circle cx="32" cy="32" r="28"/>
                <path d="M32 60 L32 32"/>
                <path d="M32 32 L16 12"/>
                <path d="M32 32 L48 12"/>
                <path d="M16 12 C 16 4 40 4 40 12"/>
            </svg>
        );
    case 'ipos':
        return (
            <svg {...commonProps}>
                <circle cx="32" cy="32" r="28"/>
                <path d="M32 4 L32 60"/>
                <path d="M16 16 L48 16"/>
                <path d="M16 32 L48 32"/>
                <path d="M16 48 L48 48"/>
                <path d="M16 16 L16 48"/>
            </svg>
        );
    default:
      return (
        <svg {...commonProps} strokeWidth="1.5">
          <path d="M32 4 C16 4 4 16 4 32 C4 48 16 60 32 60 C48 60 60 48 60 32" />
          <path d="M32 60 C32 44 44 32 60 32" />
          <path d="M4 32 C20 32 32 20 32 4" />
          <path d="M32 12 A20 20 0 0 1 52 32" />
          <path d="M12 32 A20 20 0 0 1 32 52" />
          <circle cx="32" cy="32" r="4" strokeWidth="1.5" />
          <path d="M22 22 L26 26" />
          <path d="M42 42 L38 38" />
        </svg>
      );
  }
};