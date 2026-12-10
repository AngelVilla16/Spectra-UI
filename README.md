# Spectra UI

Librería de componentes UI para **React** + **Tailwind CSS** basada en el principio de **copiar y pegar**.

En lugar de instalar un paquete cerrado, tomas el código de los componentes que necesitas y lo llevas a tu proyecto. Así mantienes control total sobre el marcado, los estilos y el comportamiento.

## Filosofía

- **Propiedad del código**: los componentes viven en tu repositorio, no en `node_modules`.
- **Sin dependencias ocultas**: cada componente es código claro que puedes leer, adaptar y extender.
- **Personalizable por diseño**: Tailwind CSS permite ajustar estilos directamente en el componente.
- **Composición simple**: componentes pequeños y reutilizables que encajan en cualquier proyecto React.

## Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Vite](https://vite.dev/) (entorno de desarrollo)
- Utilidades recomendadas: [`clsx`](https://github.com/lukeed/clsx) y [`tailwind-merge`](https://github.com/dcastil/tailwind-merge) para componer clases

## Requisitos

- Node.js 18+ (recomendado: versión LTS reciente)
- Uno de los siguientes gestores de paquetes: npm, pnpm, yarn o bun

## Empezar

```bash
# Instalar dependencias
bun install

# Iniciar entorno de desarrollo
bun dev
```

También puedes usar `npm`, `pnpm` o `yarn` con los scripts equivalentes.

## Scripts disponibles

- `bun dev` — inicia el servidor de desarrollo con HMR.
- `bun build` — genera la build de producción (type-check + Vite).
- `bun preview` — sirve localmente la build de producción.
- `bun lint` — ejecuta ESLint sobre el proyecto.

## Estructura del proyecto

```text
.
├── public/              # Recursos estáticos
├── src/
│   ├── assets/          # Imágenes y recursos de la app
│   ├── components/
│   │   ├── CodeBlock.tsx    # Bloque de código con botón de copiar
│   │   ├── Hero.tsx         # Hero de la landing
│   │   ├── PrismMark.tsx    # Logotipo de prisma
│   │   ├── SectionBeam.tsx  # Sección demo del Beam Button
│   │   └── ui/              # Componentes de la librería (BeamButton)
│   ├── data/
│   │   └── beam-button.ts   # Código y snippets para previews/docs
│   ├── lib/
│   │   └── useHashRoute.ts  # Router ligero por hash (sin dependencias)
│   ├── pages/
│   │   └── DocsPage.tsx     # Página de documentación
│   ├── App.tsx          # Layout, header y selección de página
│   ├── App.css          # Estilos heredados de la plantilla
│   ├── main.tsx         # Punto de entrada
│   └── index.css        # Tokens, utilidades y animaciones (Tailwind)
├── index.html
├── package.json
└── vite.config.ts
```

A medida que la librería crezca, la estructura recomendada para los componentes es:

```text
src/
└── components/
    └── ui/
        ├── button.tsx
        ├── input.tsx
        └── ...
```

## Demo actual

La app incluye una landing de presentación con la identidad visual de Spectra UI:

- **Hero** (`src/components/Hero.tsx`): composición centrada sobre un fondo morado profundo, con halos de luz, retícula sutil y un haz espectral. Usa las utilidades `text-spectra` y `animate-rise`, definidas en `src/index.css`.
- **PrismMark** (`src/components/PrismMark.tsx`): logotipo de prisma que descompone la luz, reutilizable en el header y el hero.
- **Header** en `src/App.tsx`: navegación sticky con blur, marca Spectra y enlaces a la landing y a la documentación.
- **SectionBeam** (`src/components/SectionBeam.tsx`): sección del componente **Beam Button** con preview interactivo y bloque de código copiable.
- **DocsPage** (`src/pages/DocsPage.tsx`): página de documentación con navegación lateral, instalación, tokens y referencia de componentes.

### Beam Button

`src/components/ui/BeamButton.tsx` es un botón con degradado de rosa a azul eléctrico (`bg-beam`). En hover **solo se eleva y enciende una sombra del mismo color** (`shadow-beam`), sin cambiar el degradado. Incluye estados `focus-visible` y respeta `prefers-reduced-motion`.

## Documentación

La documentación se sirve con un router por hash, sin dependencias externas:

- `#/` — landing.
- `#/docs` — introducción.
- `#/docs/instalacion` — instalación y CSS base.
- `#/docs/tokens` — referencia de tokens de diseño.
- `#/docs/beam-button` — referencia del Beam Button (preview, código, uso y props).

Incluye navegación lateral con sección activa, previews interactivos y bloques de código copiables mediante `src/components/CodeBlock.tsx`.

## Tokens

Los tokens viven en `src/index.css` dentro de `@theme static` y se consumen como utilidades de Tailwind o con `var(--color-…)`.

| Grupo | Tokens |
| --- | --- |
| Superficies | `ink-950`, `ink-900`, `ink-800`, `ink-700` |
| Texto | `mist-50`, `mist-100`, `mist-200`, `mist-300`, `mist-400` |
| Espectro | `spectra-pink`, `spectra-fuchsia`, `spectra-violet`, `spectra-indigo`, `spectra-blue` |
| Radios | `--radius-card` → `rounded-card`, `--radius-panel` → `rounded-panel` |
| Sombras | `--shadow-beam` → `shadow-beam`, `--shadow-glow` → `shadow-glow` |
| Animaciones | `--animate-rise` → `animate-rise`, `--animate-shimmer` → `animate-shimmer` |
| Utilidades | `bg-beam`, `text-spectra` |

Ejemplos: `bg-ink-950`, `text-mist-100/60`, `border-white/10`, `hover:shadow-beam`.

### Identidad visual

- **Paleta**: morados profundos (`ink-950`) con acentos rosa, fucsia, violeta, índigo y azul (`spectra-*`).
- **Estética**: minimalista y elegante; tipografía ligera, mucho aire y detalles apenas perceptibles.
- **Motivo**: el prisma y el espectro de luz evocan el nombre *Spectra*.
- **Accesibilidad**: las animaciones respetan `prefers-reduced-motion`.

## Cómo usar los componentes

1. Añade los tokens de `src/index.css` a tu CSS global (o adapta los nombres).
2. Explora los componentes disponibles en `src/components/ui`.
3. Copia el archivo (o los archivos) del componente que necesites a tu proyecto.
4. Ajusta las clases de Tailwind, las variantes y la API según tu caso de uso.
5. Importa y usa el componente como cualquier otro componente de React.

Ejemplo de uso:

```tsx
import { BeamButton } from './components/ui/BeamButton';

export function Example() {
  return (
    <BeamButton onClick={() => console.log('beam')}>
      Continuar
    </BeamButton>
  );
}
```

> Nota: el alias `@` y la organización de carpetas pueden variar según tu proyecto. Adapta las rutas al copiar el componente.

## Convenciones

- Componentes escritos en **TypeScript** con props tipadas.
- Estilos con utilidades de **Tailwind CSS** (sin CSS oculto innecesario).
- Variantes y composición de clases mediante `clsx` y `tailwind-merge` cuando aplique.
- API simple y predecible, fácil de modificar tras copiar el código.

## Estado del proyecto

Este repositorio está en una etapa inicial. La base técnica (React + Vite + Tailwind), la identidad visual, la landing de presentación, los tokens de diseño y la página de documentación ya están listos. Los componentes de la librería se irán incorporando progresivamente en `src/components/ui`.

## Licencia

Pendiente de definir.
