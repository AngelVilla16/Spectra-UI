import CodeBlock from './CodeBlock';
import { BeamButton } from './ui/BeamButton';
import { beamButtonCode } from '../data/beam-button';

export default function SectionBeam() {
  return (
    <section
      id="componentes"
      className="relative isolate w-full overflow-hidden border-t border-white/5 bg-ink-950 px-6 py-24 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(236,72,153,0.4), rgba(59,130,246,0.4), transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 -z-10 h-80 w-80 rounded-full bg-spectra-pink/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-spectra-blue/10 blur-[120px]"
      />

      <div className="mx-auto w-full max-w-5xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-spectra-fuchsia/70">
              <span
                aria-hidden="true"
                className="h-px w-6 bg-gradient-to-r from-spectra-pink to-spectra-blue"
              />
              01 / Beam
            </span>
            <h2 className="mt-4 text-3xl font-light tracking-[-0.03em] text-white sm:text-4xl">
              Beam Button
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-mist-100/55 sm:text-base">
              Un degradado de rosa a azul eléctrico. Al pasar el cursor solo se
              eleva y enciende una sombra a juego: sin ruido y sin cambiar el
              color.
            </p>
          </div>

          <a
            href="#/docs/beam-button"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm text-mist-200/50 transition-colors hover:text-white"
          >
            Ver documentación
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path
                d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* Preview */}
          <div className="relative flex min-h-[19rem] items-center justify-center overflow-hidden rounded-panel border border-white/10 bg-white/[0.02] lg:col-span-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
                maskImage:
                  'radial-gradient(ellipse 70% 70% at 50% 50%, #000 20%, transparent 75%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 70% 70% at 50% 50%, #000 20%, transparent 75%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(60% 80% at 20% 100%, rgba(236,72,153,0.12), transparent 70%), radial-gradient(60% 80% at 85% 0%, rgba(59,130,246,0.12), transparent 70%)',
              }}
            />

            <div className="relative flex flex-col items-center gap-5">
              <BeamButton>Continuar</BeamButton>
              <span className="text-[11px] uppercase tracking-[0.2em] text-mist-200/35">
                Hover para ver el efecto
              </span>
            </div>
          </div>

          {/* Código */}
          <CodeBlock
            code={beamButtonCode}
            filename="beam-button.tsx"
            className="lg:col-span-2"
          />
        </div>
      </div>
    </section>
  );
}
