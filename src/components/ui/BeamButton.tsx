import type { ButtonHTMLAttributes } from 'react';

type BeamButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * Botón con degradado rosa → azul eléctrico.
 * En hover solo se eleva y enciende una sombra del mismo color.
 */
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
