import './App.css';
import Hero from './components/Hero';
import PrismMark from './components/PrismMark';

function App() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0512]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#hero" className="group flex items-center gap-2.5">
            <PrismMark className="h-6 w-6" />
            <span className="text-sm font-medium uppercase tracking-[0.28em] text-white">
              Spectra
            </span>
          </a>

          <nav className="flex items-center gap-6 text-[13px] text-violet-100/60">
            <a href="#componentes" className="transition-colors hover:text-white">
              Componentes
            </a>
            <a
              href="#documentacion"
              className="hidden transition-colors hover:text-white sm:block"
            >
              Documentación
            </a>
            <a
              href="#componentes"
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-violet-50 transition-colors hover:border-white/20 hover:bg-white/[0.08]"
            >
              Empezar
            </a>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
      </main>
    </>
  );
}

export default App;
