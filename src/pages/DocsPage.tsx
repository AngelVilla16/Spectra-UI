import { useEffect, useState, type ReactNode } from 'react';
import CodeBlock from '../components/CodeBlock';
import { BeamButton } from '../components/ui/BeamButton';
import {
  beamButtonCode,
  beamButtonUsage,
  tokensCss,
} from '../data/beam-button';

type DocsPageProps = {
  section?: string;
};

const navGroups = [
  {
    title: 'Empezar',
    items: [
      { id: 'introduccion', label: 'Introducción' },
      { id: 'instalacion', label: 'Instalación' },
      { id: 'tokens', label: 'Tokens' },
    ],
  },
  {
    title: 'Componentes',
    items: [{ id: 'beam-button', label: 'Beam Button' }],
  },
];

const colorGroups = [
  {
    title: 'Superficies',
    tokens: [
      { name: 'ink-950', hex: '#0a0512', note: 'Fondo base' },
      { name: 'ink-900', hex: '#0d0716', note: 'Paneles y código' },
      { name: 'ink-800', hex: '#140b22', note: 'Superficie elevada' },
      { name: 'ink-700', hex: '#1b1029', note: 'Bordes y niveles' },
    ],
  },
  {
    title: 'Texto',
    tokens: [
      { name: 'mist-50', hex: '#f5f3ff', note: 'Texto principal' },
      { name: 'mist-100', hex: '#ede9fe', note: 'Texto secundario' },
      { name: 'mist-200', hex: '#ddd6fe', note: 'Texto atenuado' },
      { name: 'mist-300', hex: '#c4b5fd', note: 'Detalles' },
      { name: 'mist-400', hex: '#a78bfa', note: 'Acento suave' },
    ],
  },
  {
    title: 'Espectro',
    tokens: [
      { name: 'spectra-pink', hex: '#ec4899', note: 'Inicio del beam' },
      { name: 'spectra-fuchsia', hex: '#e879f9', note: 'Brillo espectral' },
      { name: 'spectra-violet', hex: '#a78bfa', note: 'Acento principal' },
      { name: 'spectra-indigo', hex: '#6366f1', note: 'Transición del beam' },
      { name: 'spectra-blue', hex: '#3b82f6', note: 'Fin del beam' },
    ],
  },
];

const utilityTokens = [
  {
    name: '--radius-card',
    utility: 'rounded-card',
    description: 'Tarjetas, tablas y bloques de código (1rem).',
  },
  {
    name: '--radius-panel',
    utility: 'rounded-panel',
    description: 'Superficies de preview amplias (1.25rem).',
  },
  {
    name: '--shadow-beam',
    utility: 'shadow-beam',
    description: 'Sombra rosa/azul del hover del Beam Button.',
  },
  {
    name: '--shadow-glow',
    utility: 'shadow-glow',
    description: 'Halo violeta para llamadas a la acción.',
  },
  {
    name: '--animate-rise',
    utility: 'animate-rise',
    description: 'Entrada suave y escalonada del contenido.',
  },
  {
    name: '--animate-shimmer',
    utility: 'animate-shimmer',
    description: 'Brillo animado del texto espectral.',
  },
  {
    name: 'bg-beam',
    utility: 'bg-beam',
    description: 'Degradado de marca rosa → índigo → azul.',
  },
  {
    name: 'text-spectra',
    utility: 'text-spectra',
    description: 'Texto recortado con el degradado espectral.',
  },
];

const beamButtonProps = [
  {
    prop: 'children',
    type: 'ReactNode',
    defaultValue: '—',
    description: 'Contenido visible del botón.',
  },
  {
    prop: 'className',
    type: 'string',
    defaultValue: "''",
    description: 'Clases adicionales para ajustar el botón.',
  },
  {
    prop: '...props',
    type: 'ButtonHTMLAttributes<HTMLButtonElement>',
    defaultValue: '—',
    description: 'Todos los atributos nativos: onClick, disabled, type…',
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div>
      <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-spectra-fuchsia/70">
        <span
          aria-hidden="true"
          className="h-px w-6 bg-gradient-to-r from-spectra-pink to-spectra-blue"
        />
        {eyebrow}
      </span>
      <h2 className="mt-3 text-2xl font-light tracking-[-0.03em] text-white sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist-100/55 sm:text-base">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}

export default function DocsPage({ section }: DocsPageProps) {
  const [active, setActive] = useState(section ?? 'introduccion');

  useEffect(() => {
    if (!section) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(section)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [section]);

  useEffect(() => {
    const sections = navGroups
      .flatMap((group) => group.items.map((item) => item.id))
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -65% 0px' },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-ink-950 text-white">
      {/* Cabecera de la documentación */}
      <div className="relative isolate overflow-hidden border-b border-white/5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute left-1/2 top-[-24rem] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[130px]" />
          <div className="absolute -right-24 top-0 h-64 w-64 rounded-full bg-spectra-blue/10 blur-[110px]" />
          <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-spectra-pink/10 blur-[110px]" />
        </div>

        <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-mist-200/80 backdrop-blur">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-spectra-pink to-spectra-blue"
            />
            Documentación
          </span>

          <h1 className="mt-5 max-w-2xl text-balance text-4xl font-light leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl">
            Todo lo necesario para{' '}
            <span className="text-spectra animate-shimmer motion-reduce:animate-none">
              construir.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist-100/55 sm:text-base">
            Instalación, tokens de diseño y referencia de los componentes de
            Spectra UI. Copia, ajusta y hazlo tuyo.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#/docs/beam-button"
              className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 text-sm font-medium text-white shadow-glow transition-colors hover:from-violet-400 hover:to-fuchsia-400"
            >
              Ver Beam Button
            </a>
            <a
              href="#/"
              className="inline-flex h-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-5 text-sm font-medium text-mist-50 transition-colors hover:border-white/20 hover:bg-white/[0.07]"
            >
              Volver al inicio
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl px-6 py-12 lg:py-16">
        <div className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14">
          {/* Navegación lateral */}
          <aside className="mb-12 lg:sticky lg:top-24 lg:mb-0 lg:self-start">
            <nav aria-label="Documentación">
              {navGroups.map((group) => (
                <div key={group.title} className="mb-6 last:mb-0">
                  <p className="mb-2 hidden text-[11px] uppercase tracking-[0.2em] text-mist-200/35 lg:block">
                    {group.title}
                  </p>
                  <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                    {group.items.map((item) => {
                      const isActive = active === item.id;
                      return (
                        <li key={item.id}>
                          <a
                            href={`#/docs/${item.id}`}
                            aria-current={isActive ? 'page' : undefined}
                            onClick={() => setActive(item.id)}
                            className={`inline-flex rounded-full border px-3 py-1.5 text-sm transition-colors lg:rounded-lg lg:border-transparent lg:px-3 lg:py-2 ${
                              isActive
                                ? 'border-white/10 bg-white/[0.06] text-white'
                                : 'border-white/10 text-mist-100/55 hover:border-white/20 hover:text-white lg:border-transparent lg:hover:bg-white/[0.04]'
                            }`}
                          >
                            {item.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          {/* Contenido */}
          <div className="min-w-0 space-y-20">
            <section id="introduccion" className="scroll-mt-24">
              <SectionHeading
                eyebrow="Empezar"
                title="Introducción"
                description="Spectra UI es una colección de componentes para React y Tailwind CSS pensada para copiar y pegar. Sin paquetes cerrados ni dependencias ocultas: el código termina en tu proyecto y evoluciona contigo."
              />

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    title: 'Propiedad total',
                    text: 'El código vive en tu repositorio. Léelo, ajústalo y extiéndelo sin fricción.',
                  },
                  {
                    title: 'Sin cajas negras',
                    text: 'Componentes pequeños, legibles y con una API predecible.',
                  },
                  {
                    title: 'Accesible por defecto',
                    text: 'Foco visible, contraste cuidado y respeto por el movimiento reducido.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-card border border-white/10 bg-white/[0.02] p-5"
                  >
                    <h3 className="text-sm font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-mist-100/50">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="instalacion" className="scroll-mt-24">
              <SectionHeading
                eyebrow="Empezar"
                title="Instalación"
                description="Spectra UI no se instala como paquete: se copia. Necesitas React, TypeScript y Tailwind CSS v4 en tu proyecto."
              />

              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-white">
                    1. Instala las dependencias
                  </h3>
                  <CodeBlock
                    code={'bun install\nbun dev'}
                    filename="Terminal"
                    className="mt-3"
                  />
                </div>

                <div>
                  <h3 className="text-sm font-medium text-white">
                    2. Añade los tokens
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-mist-100/50">
                    Copia las variables y utilidades en tu CSS global. Son la
                    base de colores, radios, sombras y animaciones.
                  </p>
                  <CodeBlock
                    code={tokensCss}
                    filename="src/index.css"
                    className="mt-3"
                  />
                </div>

                <div>
                  <h3 className="text-sm font-medium text-white">
                    3. Copia el componente
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-mist-100/50">
                    Toma el archivo de{' '}
                    <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-mist-200">
                      src/components/ui
                    </code>{' '}
                    y llévalo a tu proyecto. Ajusta las rutas de importación
                    según tu estructura.
                  </p>
                </div>
              </div>
            </section>

            <section id="tokens" className="scroll-mt-24">
              <SectionHeading
                eyebrow="Fundamentos"
                title="Tokens"
                description="La identidad de Spectra se define una sola vez en @theme y se consume como utilidades de Tailwind o con var(--color-…)."
              />

              <div className="mt-8 space-y-10">
                {colorGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-sm font-medium text-white">
                      {group.title}
                    </h3>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {group.tokens.map((token) => (
                        <div
                          key={token.name}
                          className="overflow-hidden rounded-card border border-white/10 bg-white/[0.02]"
                        >
                          <div
                            className="h-16 w-full border-b border-white/5"
                            style={{
                              backgroundColor: `var(--color-${token.name})`,
                            }}
                          />
                          <div className="p-3">
                            <p className="truncate font-mono text-xs text-mist-100/80">
                              --color-{token.name}
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] text-mist-200/35">
                              {token.hex}
                            </p>
                            <p className="mt-1.5 text-[11px] text-mist-200/50">
                              {token.note}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <div>
                  <h3 className="text-sm font-medium text-white">
                    Radios, sombras y animaciones
                  </h3>
                  <div className="mt-3 overflow-x-auto rounded-card border border-white/10">
                    <table className="w-full min-w-[34rem] text-left text-sm">
                      <thead className="border-b border-white/10 bg-white/[0.02] text-[11px] uppercase tracking-[0.16em] text-mist-200/40">
                        <tr>
                          <th className="px-4 py-3 font-medium">Token</th>
                          <th className="px-4 py-3 font-medium">Utilidad</th>
                          <th className="px-4 py-3 font-medium">Uso</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {utilityTokens.map((token) => (
                          <tr key={token.name}>
                            <td className="whitespace-nowrap px-4 py-3 font-mono text-[12px] text-mist-200/70">
                              {token.name}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 font-mono text-[12px] text-spectra-violet/80">
                              {token.utility}
                            </td>
                            <td className="px-4 py-3 text-[13px] text-mist-100/50">
                              {token.description}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            <section id="beam-button" className="scroll-mt-24">
              <SectionHeading
                eyebrow="Componentes"
                title="Beam Button"
                description="Una acción luminosa con degradado de rosa a azul eléctrico. En hover solo se eleva y enciende una sombra a juego: sin ruido y sin cambiar el color."
              />

              <div className="relative mt-8 flex min-h-[16rem] items-center justify-center overflow-hidden rounded-panel border border-white/10 bg-white/[0.02]">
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

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    title: 'Sin cambio de color',
                    text: 'El hover solo eleva el botón y enciende la sombra.',
                  },
                  {
                    title: 'Sombra a juego',
                    text: 'shadow-beam mezcla el rosa y el azul del degradado.',
                  },
                  {
                    title: 'Accesible',
                    text: 'Foco visible y animación desactivada con reduced motion.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-card border border-white/10 bg-white/[0.02] p-4"
                  >
                    <h3 className="text-[13px] font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-relaxed text-mist-100/50">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-white">Código</h3>
                  <CodeBlock
                    code={beamButtonCode}
                    filename="beam-button.tsx"
                    className="mt-3"
                  />
                </div>

                <div>
                  <h3 className="text-sm font-medium text-white">Uso</h3>
                  <CodeBlock
                    code={beamButtonUsage}
                    filename="example.tsx"
                    className="mt-3"
                  />
                </div>

                <div>
                  <h3 className="text-sm font-medium text-white">Props</h3>
                  <div className="mt-3 overflow-x-auto rounded-card border border-white/10">
                    <table className="w-full min-w-[38rem] text-left text-sm">
                      <thead className="border-b border-white/10 bg-white/[0.02] text-[11px] uppercase tracking-[0.16em] text-mist-200/40">
                        <tr>
                          <th className="px-4 py-3 font-medium">Prop</th>
                          <th className="px-4 py-3 font-medium">Tipo</th>
                          <th className="px-4 py-3 font-medium">Default</th>
                          <th className="px-4 py-3 font-medium">Descripción</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {beamButtonProps.map((prop) => (
                          <tr key={prop.prop}>
                            <td className="whitespace-nowrap px-4 py-3 font-mono text-[12px] text-mist-200/70">
                              {prop.prop}
                            </td>
                            <td className="px-4 py-3 font-mono text-[12px] text-spectra-violet/70">
                              {prop.type}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 font-mono text-[12px] text-mist-100/40">
                              {prop.defaultValue}
                            </td>
                            <td className="px-4 py-3 text-[13px] text-mist-100/50">
                              {prop.description}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            <div className="flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-mist-200/40">
                La documentación crecerá con cada componente.
              </p>
              <a
                href="#/"
                className="group inline-flex items-center gap-1.5 text-sm text-mist-100/60 transition-colors hover:text-white"
              >
                Volver al inicio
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
          </div>
        </div>
      </div>
    </div>
  );
}
