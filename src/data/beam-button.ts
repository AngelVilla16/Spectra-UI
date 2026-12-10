export const beamButtonCode = `import type { ButtonHTMLAttributes } from 'react';

type BeamButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function BeamButton({
  className = '',
  children,
  ...props
}: BeamButtonProps) {
  return (
    <button
      className={[
        'relative inline-flex h-12 items-center justify-center rounded-full px-7',
        'bg-beam border border-white/15 text-sm font-medium text-white',
        'transition-[transform,box-shadow] duration-300 ease-out',
        'hover:-translate-y-1 hover:shadow-beam',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spectra-pink/70',
        'focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950',
        'active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}
`;

export const beamButtonUsage = `import { BeamButton } from './components/ui/BeamButton';

export function Example() {
  return (
    <BeamButton onClick={() => console.log('beam')}>
      Continuar
    </BeamButton>
  );
}
`;

export const tokensCss = `@import "tailwindcss";

@theme static {
  /* Superficies */
  --color-ink-950: #0a0512;
  --color-ink-900: #0d0716;
  --color-ink-800: #140b22;
  --color-ink-700: #1b1029;

  /* Texto */
  --color-mist-50: #f5f3ff;
  --color-mist-100: #ede9fe;
  --color-mist-200: #ddd6fe;
  --color-mist-300: #c4b5fd;
  --color-mist-400: #a78bfa;

  /* Espectro */
  --color-spectra-pink: #ec4899;
  --color-spectra-fuchsia: #e879f9;
  --color-spectra-violet: #a78bfa;
  --color-spectra-indigo: #6366f1;
  --color-spectra-blue: #3b82f6;

  /* Radios y sombras */
  --radius-card: 1rem;
  --radius-panel: 1.25rem;
  --shadow-beam: 0 20px 40px -12px rgba(236, 72, 153, 0.6),
    0 18px 45px -10px rgba(59, 130, 246, 0.55);
  --shadow-glow: 0 10px 40px -12px rgba(168, 85, 247, 0.8);

  /* Animaciones */
  --animate-rise: spectra-rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
  --animate-shimmer: spectra-shimmer 9s ease-in-out infinite;
}

@utility bg-beam {
  background-image: linear-gradient(
    110deg,
    var(--color-spectra-pink) 0%,
    var(--color-spectra-indigo) 55%,
    var(--color-spectra-blue) 100%
  );
}

@utility text-spectra {
  background-image: linear-gradient(
    100deg,
    var(--color-mist-200) 0%,
    var(--color-mist-100) 22%,
    var(--color-spectra-fuchsia) 44%,
    var(--color-mist-300) 66%,
    var(--color-mist-200) 88%
  );
  background-size: 220% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

@keyframes spectra-rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes spectra-shimmer {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
`;
