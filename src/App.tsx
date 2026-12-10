import { useEffect } from 'react';
import './App.css';
import Hero from './components/Hero';
import PrismMark from './components/PrismMark';
import SectionBeam from './components/SectionBeam';
import DocsPage from './pages/DocsPage';
import { useHashRoute } from './lib/useHashRoute';

function App() {
  const route = useHashRoute();
  const isDocs = route.page === 'docs';
  const onComponentDocs = isDocs && route.section === 'beam-button';

  useEffect(() => {
    if (!isDocs) window.scrollTo({ top: 0, behavior: 'auto' });
  }, [isDocs]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#/" className="group flex items-center gap-2.5">
            <PrismMark className="h-6 w-6" />
            <span className="text-sm font-medium uppercase tracking-[0.28em] text-white">
              Spectra
            </span>
          </a>

          <nav className="flex items-center gap-6 text-[13px] text-mist-100/60">
            <a
              href="#/docs/beam-button"
              className={`transition-colors hover:text-white ${
                onComponentDocs ? 'text-white' : ''
              }`}
            >
              Componentes
            </a>
            <a
              href="#/docs"
              className={`hidden transition-colors hover:text-white sm:block ${
                isDocs && !onComponentDocs ? 'text-white' : ''
              }`}
            >
              Documentación
            </a>
            <a
              href={isDocs ? '#/' : '#/docs'}
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-mist-50 transition-colors hover:border-white/20 hover:bg-white/[0.08]"
            >
              {isDocs ? 'Inicio' : 'Empezar'}
            </a>
          </nav>
        </div>
      </header>

      <main>
        {isDocs ? (
          <DocsPage section={route.section} />
        ) : (
          <>
            <Hero />
            <SectionBeam />
          </>
        )}
      </main>
    </>
  );
}

export default App;
