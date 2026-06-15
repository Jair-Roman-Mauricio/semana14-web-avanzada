# Semana 14 — Portafolio Personal con SEO Optimizado

**Desarrollo de Aplicaciones Web Avanzado**

Aplicación web de portafolio personal desarrollada con **Next.js**, **TypeScript** y **Tailwind CSS**, aplicando buenas prácticas de SEO, optimización de imágenes y generación de sitemap dinámico.

El proyecto se encuentra en la carpeta [`my-portfolio/`](./my-portfolio).

## Requisitos

- Node.js 18+
- [pnpm](https://pnpm.io/)

## Instalación

```bash
cd my-portfolio
pnpm install
```

## Desarrollo

```bash
cd my-portfolio
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Build de producción y auditoría Lighthouse

```bash
cd my-portfolio
pnpm build
pnpm start
```

Para auditoría Lighthouse con score > 90:

```bash
cd my-portfolio
pnpm audit
```

> **Importante:** Ejecuta Lighthouse sobre el build de producción (`pnpm audit` o `pnpm start`), no sobre `pnpm dev`. En modo desarrollo el score de Performance suele quedar entre 75–85.

## Estructura del proyecto

```
my-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── projects/
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   ├── lib/data.ts
│   └── types/index.ts
├── public/images/
├── capturas/
└── scripts/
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
- `next/image` con `loading="lazy"`
- Tamaños responsivos con `sizes` y `deviceSizes`

### Parte 4 — Sitemap dinámico
- `src/app/sitemap.ts` — disponible en `/sitemap.xml`

### Parte 5 — robots.txt dinámico
- `src/app/robots.ts` — disponible en `/robots.txt`

### Parte 6 — Verificación de SEO
- Inspección de etiquetas `<meta>` y Open Graph en DevTools
- Auditoría Lighthouse Desktop y Mobile (objetivo: score > 90)

### Parte 7 — Contacto y despliegue
- Página `/contact` con formulario e información de contacto
- `sitemap.xml` y `robots.txt` actualizados con la ruta de contacto
- Despliegue en [Vercel](https://vercel.com) con dominio personalizado

## Despliegue en Vercel

### 1. Conectar el repositorio

1. Inicia sesión en [vercel.com](https://vercel.com) con tu cuenta de GitHub.
2. **Add New → Project** e importa `Jair-Roman-Mauricio/semana14-web-avanzada`.
3. En **Root Directory**, selecciona `my-portfolio`.
4. Framework: **Next.js** (detectado automáticamente).
5. En **Environment Variables**, agrega:
   - `NEXT_PUBLIC_SITE_URL` = `https://tu-dominio.vercel.app` (o tu dominio personalizado).
6. Haz clic en **Deploy**.

### 2. Dominio gratuito de Vercel

Tras el despliegue, Vercel asigna una URL gratuita:

```
https://<nombre-proyecto>.vercel.app
```

Copia esa URL y actualiza `NEXT_PUBLIC_SITE_URL` en **Settings → Environment Variables**, luego redeploy.

### 3. Dominio personalizado (Freenom u otro proveedor)

> **Nota:** [Freenom](https://www.freenom.com) dejó de ofrecer dominios gratuitos de forma confiable. Alternativas: dominios `.vercel.app` (gratis), [eu.org](https://nic.eu.org), o dominios de bajo costo (`.xyz`, `.site`).

Si obtienes un dominio gratuito o de pago:

1. En Vercel: **Project → Settings → Domains → Add**.
2. Ingresa tu dominio (ej. `tuportafolio.tk`).
3. En el panel de tu proveedor de dominio, configura los DNS que Vercel indique:

| Tipo | Nombre | Valor |
|------|--------|-------|
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

4. Espera la propagación DNS (hasta 48 h).
5. Actualiza `NEXT_PUBLIC_SITE_URL` con tu dominio y redeploy.

Documentación: [Añadir dominio en Vercel](https://vercel.com/docs/domains/working-with-domains/add-a-domain)

### URL de producción

**Sitio desplegado:** https://my-portfolio-beta-blue-86.vercel.app

- `/contact` — Página de contacto
- `/sitemap.xml` — Sitemap actualizado
- `/robots.txt` — Robots actualizado

## Capturas de pantalla

### Inicio (`/`)

![Página de inicio](./my-portfolio/capturas/01-inicio.png)

### Proyectos (`/projects`)

![Listado de proyectos](./my-portfolio/capturas/02-proyectos.png)

### Detalle de proyecto (`/projects/ecommerce-platform`)

![Detalle del proyecto](./my-portfolio/capturas/03-detalle-proyecto.png)

### Sobre Mí (`/about`)

![Página Sobre Mí](./my-portfolio/capturas/04-sobre-mi.png)

### Sitemap (`/sitemap.xml`)

![Sitemap XML](./my-portfolio/capturas/05-sitemap.xml.png)

### Robots (`/robots.txt`)

![Robots.txt](./my-portfolio/capturas/06-robots.txt.png)

### Verificación SEO — Meta tags en DevTools

![Meta tags Open Graph](./my-portfolio/capturas/07-meta-tags-devtools.png)

### Lighthouse Audit — Desktop

![Lighthouse Desktop](./my-portfolio/capturas/08-lighthouse-desktop.png)

### Lighthouse Audit — Mobile

![Lighthouse Mobile](./my-portfolio/capturas/09-lighthouse-mobile.png)

## Tecnologías

- [Next.js 16](https://nextjs.org/) — App Router + Turbopack
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)
