# Portafolio Personal — SEO Optimizado

Aplicación web de portafolio personal desarrollada con **Next.js**, **TypeScript** y **Tailwind CSS**, aplicando buenas prácticas de SEO, optimización de imágenes y generación de sitemap dinámico.

## Requisitos

- Node.js 18+
- [pnpm](https://pnpm.io/)

## Instalación

```bash
pnpm install
```

## Desarrollo

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Build de producción

```bash
pnpm build
pnpm start
```

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx          # Layout global con meta tags SEO
│   ├── page.tsx            # Página de inicio
│   ├── about/page.tsx      # Página Sobre Mí
│   ├── projects/
│   │   ├── page.tsx        # Listado de proyectos
│   │   └── [slug]/page.tsx # Detalle con meta tags dinámicos
│   ├── sitemap.ts          # Sitemap dinámico para SEO
│   └── robots.ts           # robots.txt dinámico para SEO
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ProjectCard.tsx     # Tarjeta con lazy loading
├── lib/data.ts             # Datos de proyectos e info personal
└── types/index.ts          # Tipos TypeScript
```

## Características implementadas

### Parte 1 — Meta tags dinámicos
- Metadata global en `layout.tsx` (Open Graph, Twitter Cards, robots)
- Metadata por página en `/projects` y `/about`
- `generateMetadata` dinámico en `/projects/[slug]`
- `generateStaticParams` para pre-renderizado estático

### Parte 2 — Componentes compartidos
- `Header` con navegación sticky
- `Footer` con enlaces sociales y `aria-label`
- `ProjectCard` reutilizable

### Parte 3 — Optimización de imágenes
- Configuración AVIF/WebP en `next.config.ts`
- `next/image` con `loading="lazy"` en tarjetas y página About
- Tamaños responsivos con `sizes` y `deviceSizes`

### Parte 4 — Sitemap dinámico
- `src/app/sitemap.ts` genera rutas estáticas y dinámicas automáticamente
- Disponible en `/sitemap.xml`

### Parte 5 — robots.txt dinámico
- `src/app/robots.ts` genera reglas para crawlers y referencia al sitemap
- Disponible en `/robots.txt`

### Parte 6 — Verificación de SEO
- Inspección de etiquetas `<meta>` y Open Graph (`og:`) en DevTools
- Auditoría Lighthouse en modo Desktop y Mobile (objetivo: score > 90)

> **Importante:** Para obtener score > 90 en Lighthouse, detén `pnpm dev` y ejecuta `pnpm audit`. Eso levanta el build de producción en el puerto 3000. Con `pnpm dev` el score suele quedar entre 75–85 por el overhead de desarrollo.

## Capturas de pantalla

Páginas probadas en `http://localhost:3000`:

### Inicio (`/`)

![Página de inicio](./capturas/01-inicio.png)

### Proyectos (`/projects`)

![Listado de proyectos](./capturas/02-proyectos.png)

### Detalle de proyecto (`/projects/ecommerce-platform`)

![Detalle del proyecto E-commerce Platform](./capturas/03-detalle-proyecto.png)

### Sobre Mí (`/about`)

![Página Sobre Mí](./capturas/04-sobre-mi.png)

### Sitemap (`/sitemap.xml`)

![Sitemap XML](./capturas/05-sitemap.xml.png)

### Robots (`/robots.txt`)

![Robots.txt](./capturas/06-robots.txt.png)

### Verificación SEO — Meta tags en DevTools

![Meta tags Open Graph en DevTools](./capturas/07-meta-tags-devtools.png)

### Lighthouse Audit — Desktop

![Lighthouse Desktop](./capturas/08-lighthouse-desktop.png)

### Lighthouse Audit — Mobile

![Lighthouse Mobile](./capturas/09-lighthouse-mobile.png)

## Regenerar capturas

Con el servidor en ejecución (`pnpm dev` o `pnpm start`):

```bash
# Capturas de páginas
node scripts/capture-screenshots.mjs

# Capturas de verificación SEO (recomendado con pnpm start)
BASE_URL=http://localhost:3000 node scripts/capture-seo-verification.mjs
```

Las imágenes se guardan en la carpeta `capturas/`.

## Personalización

Edita `src/lib/data.ts` para actualizar tu información personal y los proyectos del portafolio.

## Tecnologías

- [Next.js 16](https://nextjs.org/) — App Router + Turbopack
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)
