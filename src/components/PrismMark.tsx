import { useId } from 'react';

type PrismMarkProps = {
  className?: string;
};

/**
 * Marca de Spectra: un prisma que descompone la luz.
 * Se usa en el header y en el hero, por eso los gradientes tienen id único.
 */
export default function PrismMark({ className }: PrismMarkProps) {
  const id = useId();
  const strokeGradient = `prism-stroke-${id}`;
  const fillGradient = `prism-fill-${id}`;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={strokeGradient}
          x1="10"
          y1="36"
          x2="38"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#a78bfa" />
          <stop offset="0.55" stopColor="#e879f9" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient
          id={fillGradient}
          x1="24"
          y1="12"
          x2="24"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#c4b5fd" stopOpacity="0.32" />
          <stop offset="1" stopColor="#a78bfa" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M24 10 38 35H10L24 10Z"
        fill={`url(#${fillGradient})`}
        stroke={`url(#${strokeGradient})`}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Haz de luz entrando al prisma */}
      <path
        d="M4 30h9"
        stroke="#ddd6fe"
        strokeOpacity="0.55"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Espectro que se dispersa a la salida */}
      <path
        d="M32.5 26h8.5M34.5 30h8M37 34h6"
        stroke={`url(#${strokeGradient})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
