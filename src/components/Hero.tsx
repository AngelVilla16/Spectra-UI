import PrismMark from './PrismMark';

const traits = ['Accesible', 'Reutilizable', 'Ligero'];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate w-full overflow-hidden bg-ink-950 text-white"
    >
      {/* Capas de fondo: halos, retícula y haz de luz */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-30rem] h-[52rem] w-[52rem] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />
        <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[120px]" />
        <div className="absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]" />

        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage:
              'radial-gradient(ellipse 65% 55% at 50% 40%, #000 25%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 65% 55% at 50% 40%, #000 25%, transparent 75%)',
          }}
        />

        {/* Haz vertical tenue desde el borde superior */}
        <div className="absolute left-1/2 top-0 h-[32rem] w-px -translate-x-1/2 bg-gradient-to-b from-violet-300/40 via-fuchsia-300/10 to-transparent" />
        <div className="absolute left-1/2 top-0 h-px w-[70%] max-w-5xl -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-5xl flex-col items-center justify-center px-6 py-24 text-center sm:py-28">
        <div
          className="inline-flex animate-rise items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur motion-reduce:animate-none"
          style={{ animationDelay: '0ms' }}
        >
          <PrismMark className="h-4 w-4" />
          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-mist-200/80">
            Spectra UI
          </span>
        </div>

        <h1
          className="mt-8 max-w-4xl animate-rise text-balance text-5xl font-light leading-[1.03] tracking-[-0.04em] text-white motion-reduce:animate-none sm:text-6xl lg:text-[5.25rem]"
          style={{ animationDelay: '90ms' }}
        >
          Interfaces
          <br className="hidden sm:block" />{' '}
          <span className="text-spectra animate-shimmer motion-reduce:animate-none">
            espectrales.
          </span>
        </h1>

        <p
          className="mt-6 max-w-xl animate-rise text-pretty text-base leading-relaxed text-mist-100/60 motion-reduce:animate-none sm:text-lg"
          style={{ animationDelay: '180ms' }}
        >
          Componentes accesibles y enfocados en la reutilización. Interfaces con
          carácter, construidas con la precisión de un prisma.
        </p>

        <div
          className="mt-10 flex w-full animate-rise flex-col items-center justify-center gap-3 motion-reduce:animate-none sm:w-auto sm:flex-row"
          style={{ animationDelay: '270ms' }}
        >
          <a
            href="#componentes"
            className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-7 text-sm font-medium text-white shadow-glow transition-colors duration-300 hover:from-violet-400 hover:to-fuchsia-400 sm:w-auto"
          >
            Explorar componentes
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path
                d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="#/docs"
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-7 text-sm font-medium text-mist-50 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.07] sm:w-auto"
          >
            Documentación
          </a>
        </div>

        <ul
          className="mt-14 flex animate-rise flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-mist-200/45 motion-reduce:animate-none"
          style={{ animationDelay: '360ms' }}
        >
          {traits.map((trait, index) => (
            <li key={trait} className="flex items-center gap-5">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-mist-300/30"
                />
              )}
              {trait}
            </li>
          ))}
        </ul>
      </div>

      {/* Filo inferior espectral, muy discreto */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-spectra-violet/40 to-transparent"
      />
    </section>
  );
}
