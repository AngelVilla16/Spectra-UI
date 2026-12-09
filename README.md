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
│   ├── components/      # Componentes de la demo (Hero, PrismMark)
│   ├── App.tsx          # Layout, header y vista/demo
│   ├── App.css          # Estilos heredados de la plantilla
│   ├── main.tsx         # Punto de entrada
│   └── index.css        # Estilos globales, tema y animaciones (Tailwind)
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

- **Hero** (`src/components/Hero.tsx`): composición centrada sobre un fondo morado profundo, con halos de luz, retícula sutil y un haz espectral. Usa el texto degradado `.spectra-text` y la animación de entrada `.spectra-rise`, definidos en `src/index.css`.
- **PrismMark** (`src/components/PrismMark.tsx`): logotipo de prisma que descompone la luz, reutilizable en el header y el hero.
- **Header** en `src/App.tsx`: navegación sticky con blur y la marca Spectra.

### Identidad visual

- **Paleta**: morados profundos (`#0a0512`) con acentos violeta, fucsia e índigo.
- **Estética**: minimalista y elegante; tipografía ligera, mucho aire y detalles apenas perceptibles.
- **Motivo**: el prisma y el espectro de luz evocan el nombre *Spectra*.
- **Accesibilidad**: las animaciones respetan `prefers-reduced-motion`.

## Cómo usar los componentes

1. Explora los componentes disponibles en `src/components`.
2. Copia el archivo (o los archivos) del componente que necesites a tu proyecto.
3. Ajusta las clases de Tailwind, las variantes y la API según tu caso de uso.
4. Importa y usa el componente como cualquier otro componente de React.

Ejemplo de uso esperado:

```tsx
import { Button } from "@/components/ui/button"

export function Example() {
  return <Button>Guardar cambios</Button>
}
```

> Nota: el alias `@` y la organización de carpetas pueden variar según tu proyecto. Adapta las rutas al copiar el componente.

## Convenciones

- Componentes escritos en **TypeScript** con props tipadas.
- Estilos con utilidades de **Tailwind CSS** (sin CSS oculto innecesario).
- Variantes y composición de clases mediante `clsx` y `tailwind-merge` cuando aplique.
- API simple y predecible, fácil de modificar tras copiar el código.

## Estado del proyecto

Este repositorio está en una etapa inicial. La base técnica (React + Vite + Tailwind) y la identidad visual están listas, con una landing de presentación funcional. Los componentes de la librería se irán incorporando progresivamente en `src/components/ui`.

## Licencia

Pendiente de definir.
